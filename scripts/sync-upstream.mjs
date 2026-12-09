#!/usr/bin/env node
// Mirrors the Basecoat docs (https://basecoatui.com, MIT) into this package.
//
//   node scripts/sync-upstream.mjs            # sync docs + generated examples
//
// What it writes:
//   usage/<category>/<slug>-usage.md          one Markdown page per component, utility or guide
//   components/<category>/<slug>.html         the page's main preview
//   components/<category>/<slug>-<example>.html   each "### Example" under "## Examples"
//   catalog.json                              names, categories and descriptions from llms.txt
//   LICENSE-basecoat.md                       Basecoat's MIT license for the mirrored content
//
// Pass --allow-removals when upstream intentionally drops a page.
//
// components/combine/ holds hand-written page examples and is never touched;
// every other components/<category>/ folder is regenerated from scratch.
// It also sets "basecoatVersion" in package.json; the server reads the version
// from catalog.json and rewrites the CDN links in scripts/setup.html to match.

import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://basecoatui.com';

// Upstream slug -> MCP category. Anything missing fails the sync so new
// components get a deliberate home.
const CATEGORIES = {
  forms: [
    'button', 'button-group', 'calendar', 'checkbox', 'combobox', 'date-picker', 'field',
    'input', 'input-group', 'input-otp', 'label', 'native-select', 'questionnaire',
    'radio-group', 'select', 'slider', 'switch', 'textarea', 'toggle', 'toggle-group',
  ],
  layout: [
    'aspect-ratio', 'avatar', 'card', 'carousel', 'chart', 'code-block', 'data-table',
    'direction', 'item', 'kbd', 'resizable', 'scroll-area', 'separator', 'skeleton',
    'table', 'typeset',
  ],
  feedback: ['alert', 'alert-dialog', 'badge', 'dialog', 'empty', 'marker', 'progress', 'spinner', 'toast'],
  interactive: [
    'collapsible', 'command', 'context-menu', 'drawer', 'dropdown-menu', 'hover-card',
    'popover', 'sheet', 'theme-switcher', 'tooltip',
  ],
  navigation: ['accordion', 'breadcrumb', 'menubar', 'navigation-menu', 'pagination', 'sidebar', 'tabs'],
  conversation: ['attachment', 'bubble', 'message', 'message-scroller', 'trace'],
  utils: ['scroll-fade', 'scrollbar', 'shimmer', 'transition-details'],
  guides: ['introduction', 'installation', 'customization', 'templates'],
};

const HAND_WRITTEN = 'combine';

// Setup notes prepended to snippets that do not work from the markup alone
const SNIPPET_NOTES = {
  'data-table': html => {
    const id = html.match(/id="([^"]+)"[^>]*data-payments-example/)?.[1] ?? 'payments-demo';
    return `<!-- Needs simple-datatables and Basecoat's payments.js helper. In <head>:
       <script src="https://cdn.jsdelivr.net/npm/simple-datatables@10.3.0/dist/umd/simple-datatables.js" defer></script>
     Save https://basecoatui.com/examples/payments.js beside the page, then at the end of <body>:
       <script type="module">
         import { mountPayments } from "./payments.js";
         mountPayments(document.getElementById("${id}"), simpleDatatables.DataTable);
       </script>
     See get_usage("data-table"). -->
`;
  },
};

const TOASTER = '<!-- Toast container used by this example; omit it if your page already has one -->\n'
  + '<ol id="toaster" class="toaster" role="list" aria-label="Notifications"></ol>\n';

// Rewrites that make upstream demo code run on a plain static page
function fixSnippet(html) {
  // The docs render a page-level #toaster outside the code fences; snippets that call it need their own
  const needsToaster = /getElementById\(['"]toaster['"]\)/.test(html) && !/id=["']toaster["']/.test(html);
  return (needsToaster ? TOASTER : '') + html
    // Demo images live on the docs site
    .replace(/(src|href)="\/assets\/images\//g, `$1="${SITE}/assets/images/`)
    // Bare npm import that only resolves with a bundler
    .replace(/from "chrono-node\/en"/g, 'from "https://cdn.jsdelivr.net/npm/chrono-node@2/en/+esm"');
}

const categoryOf = {};
for (const [category, slugs] of Object.entries(CATEGORIES)) {
  for (const slug of slugs) categoryOf[slug] = category;
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/`/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

async function fetchText(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

// Returns { main, examples: [{ title, html }] } from a component page.
function extractExamples(markdown) {
  const lines = markdown.split('\n');
  const blocks = [];
  let heading2 = null;
  let heading3 = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith('## ')) { heading2 = line.slice(3).trim(); heading3 = null; continue; }
    if (line.startsWith('### ')) { heading3 = line.slice(4).trim(); continue; }
    if (/^\s*```html\s*$/.test(line)) {
      const indent = line.match(/^\s*/)[0].length;
      const body = [];
      i++;
      while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) {
        body.push(lines[i].slice(Math.min(indent, lines[i].match(/^\s*/)[0].length)));
        i++;
      }
      // A fence that runs to the end of the page means the response was cut off mid-example
      if (i >= lines.length) throw new Error('unclosed HTML code block');
      blocks.push({ heading2, heading3, html: body.join('\n').trim() });
    }
  }

  // Pages without a top preview (e.g. Sidebar) fall back to the first Usage example
  const main = blocks.find(b => b.heading2 === null)?.html
    ?? blocks.find(b => b.heading2 === 'Usage' && !/^(<script\b[^>]*><\/script>\s*)+$/.test(b.html))?.html
    ?? null;
  const grouped = new Map();
  for (const b of blocks) {
    if (b.heading2 !== 'Examples' || !b.heading3) continue;
    const prev = grouped.get(b.heading3);
    grouped.set(b.heading3, prev ? `${prev}\n\n${b.html}` : b.html);
  }
  return { main, examples: [...grouped].map(([title, html]) => ({ title, html })) };
}

function pageUrl(slug, category) {
  if (category === 'guides' || slug === 'typeset') return `${SITE}/${slug}.md`;
  if (category === 'utils') return `${SITE}/utils/${slug}.md`;
  return `${SITE}/components/${slug}.md`;
}

// Docs link to other pages with site-relative URLs, which mean nothing outside basecoatui.com.
// Only prose is rewritten; code fences keep their placeholder links (href="/introduction" in a menu demo).
function absolutizeLinks(markdown) {
  return markdown
    .split(/(^\s*```[\s\S]*?^\s*```\s*$)/m)
    .map((part, index) => index % 2 === 1
      ? part.replace(/(src|href)="\/assets\/images\//g, `$1="${SITE}/assets/images/`)
      : part
        .replace(/\]\(\/(?!\/)/g, `](${SITE}/`)
        .replace(/href="\/(?!\/)/g, `href="${SITE}/`))
    .join('');
}

async function main() {
  // Two overlapping runs would trade backups, so only one may run at a time
  const lockPath = path.join(ROOT, '.sync.lock');
  let lock;
  try {
    lock = await fs.open(lockPath, 'wx');
  } catch (error) {
    if (error.code === 'EEXIST') {
      throw new Error(`Another sync is running (${lockPath} exists). Delete it if no sync is running.`);
    }
    throw error;
  }
  try {
    await sync();
  } finally {
    await lock.close();
    await fs.rm(lockPath, { force: true });
  }
}

async function sync() {
  const llms = await fetchText(`${SITE}/llms.txt`);
  const entries = [...llms.matchAll(/^- \[([^\]]+)\]\((https:\/\/basecoatui\.com\/[^)]+\.md)\)(?::\s*(.*))?$/gm)]
    .map(([, title, url, description]) => ({
      title,
      slug: url.replace(/^.*\//, '').replace(/\.md$/, ''),
      description: (description || '').trim(),
    }));

  if (entries.length === 0) {
    throw new Error('Found no pages in llms.txt. Did its link format change?');
  }

  const unknown = entries.filter(e => !categoryOf[e.slug]).map(e => e.slug);
  if (unknown.length) {
    throw new Error(`Add these upstream pages to CATEGORIES: ${unknown.join(', ')}`);
  }

  // A truncated index would silently drop components, so removals must be confirmed
  // Only a missing catalog (first sync) counts as an empty baseline; an unreadable one is an error
  let previous = [];
  try {
    previous = JSON.parse(await fs.readFile(path.join(ROOT, 'catalog.json'), 'utf-8')).components;
  } catch (error) {
    if (error.code !== 'ENOENT') {
      throw new Error(`Cannot read the existing catalog.json (${error.message}). Fix or delete it before syncing.`);
    }
  }
  const current = new Set(entries.map(entry => entry.slug));
  const removed = previous.map(entry => entry.name).filter(name => !current.has(name));
  if (removed.length && !process.argv.includes('--allow-removals')) {
    throw new Error(`Upstream no longer lists: ${removed.join(', ')}. Re-run with --allow-removals if that is intended.`);
  }

  const installation = await fetchText(`${SITE}/installation.md`);
  const version = installation.match(/basecoat-css@(\d+\.\d+\.\d+)/)?.[1];
  if (!version) throw new Error('Could not read the Basecoat version from installation.md');

  // Build everything in a staging folder and swap it in only after every page downloaded,
  // so a network error or upstream change never leaves the package half-empty
  const staging = await fs.mkdtemp(path.join(ROOT, '.sync-'));
  try {
    const catalog = await build(entries, version, staging);

    // A page truncated by the server still parses, so also refuse to drop individual snippets
    const now = new Set(catalog.components.flatMap(entry => entry.examples));
    const lost = previous.flatMap(entry => entry.examples ?? []).filter(name => !now.has(name));
    if (lost.length && !process.argv.includes('--allow-removals')) {
      throw new Error(`These snippets would disappear: ${lost.join(', ')}. Re-run with --allow-removals if that is intended.`);
    }

    // package.json is staged too, so basecoatVersion only changes together with the mirror
    const pkg = JSON.parse(await fs.readFile(path.join(ROOT, 'package.json'), 'utf-8'));
    pkg.basecoatVersion = version;
    await fs.writeFile(path.join(staging, 'package.json'), JSON.stringify(pkg, null, 2) + '\n');

    // Content changes can't be told apart from a short-but-complete response, so surface
    // big shrinks for the maintainer's diff review instead of guessing
    const shrunk = [];
    for (const entry of catalog.components) {
      for (const name of entry.examples) {
        const file = path.join('components', entry.category, `${name}.html`);
        const before = await fs.stat(path.join(ROOT, file)).then(stat => stat.size).catch(() => null);
        const after = (await fs.stat(path.join(staging, file))).size;
        if (before && after < before * 0.5) shrunk.push(`${name} (${before} -> ${after} bytes)`);
      }
    }
    if (shrunk.length) {
      console.warn(`Review these snippets; each lost more than half its size:\n  ${shrunk.join('\n  ')}`);
    }

    await swapIn(staging);
  } finally {
    await fs.rm(staging, { recursive: true, force: true });
  }
}

// Replaces the generated files with the staged ones. The live copies are moved aside first and
// restored if anything fails, so components/combine and the old mirror are never lost.
const GENERATED = ['usage', 'components', 'catalog.json', 'LICENSE-basecoat.md', 'package.json'];

async function swapIn(staging) {
  await fs.cp(path.join(ROOT, 'components', HAND_WRITTEN), path.join(staging, 'components', HAND_WRITTEN), {
    recursive: true,
    errorOnExist: true,
  });

  const backup = await fs.mkdtemp(path.join(ROOT, '.sync-backup-'));
  const moved = [];
  const placed = [];
  try {
    for (const item of GENERATED) {
      try {
        await fs.rename(path.join(ROOT, item), path.join(backup, item));
        moved.push(item);
      } catch (error) {
        if (error.code !== 'ENOENT') throw error;
      }
    }
    for (const item of GENERATED) {
      await fs.rename(path.join(staging, item), path.join(ROOT, item));
      placed.push(item);
    }
  } catch (error) {
    // Undo only what this run did: remove items it placed, then put back items it moved aside.
    // Anything never moved is still the live copy and is left alone.
    for (const item of placed) {
      await fs.rm(path.join(ROOT, item), { recursive: true, force: true });
    }
    for (const item of moved) {
      await fs.rename(path.join(backup, item), path.join(ROOT, item));
    }
    await fs.rm(backup, { recursive: true, force: true });
    throw error;
  }
  await fs.rm(backup, { recursive: true, force: true });
}

async function build(entries, version, OUT) {
  const slugs = new Set(entries.map(entry => entry.slug));

  const catalog = { basecoatVersion: version, source: SITE, components: [] };
  let snippetCount = 0;

  for (const entry of entries) {
    const category = categoryOf[entry.slug];
    const markdown = await fetchText(pageUrl(entry.slug, category));
    // An empty or placeholder 200 response must not replace a real page
    if (!/^# \S/m.test(markdown) || markdown.trim().length < 200) {
      throw new Error(`${pageUrl(entry.slug, category)} looks empty or malformed (${markdown.trim().length} chars)`);
    }
    // Every code fence must be closed, or the page was truncated
    if ((markdown.match(/^\s*```/gm) ?? []).length % 2 !== 0) {
      throw new Error(`${pageUrl(entry.slug, category)} has an unclosed code block (truncated response?)`);
    }

    const usageDir = path.join(OUT, 'usage', category);
    await fs.mkdir(usageDir, { recursive: true });
    const header = `<!-- Source: ${pageUrl(entry.slug, category)} (Basecoat ${version}, MIT License) -->\n\n`;
    await fs.writeFile(path.join(usageDir, `${entry.slug}-usage.md`), header + absolutizeLinks(markdown).trim() + '\n');

    const record = { name: entry.slug, title: entry.title, category, description: entry.description, examples: [] };

    if (category !== 'guides') {
      const { main: mainHtml, examples } = extractExamples(markdown);
      const componentDir = path.join(OUT, 'components', category);
      await fs.mkdir(componentDir, { recursive: true });

      const write = async (name, title, html) => {
        if (!html) return;
        const note = SNIPPET_NOTES[entry.slug]?.(html) ?? '';
        const comment = `<!-- ${entry.title}${title ? ` - ${title}` : ''}: ${entry.description} -->\n${note}`;
        await fs.writeFile(path.join(componentDir, `${name}.html`), comment + fixSnippet(html) + '\n');
        record.examples.push(name);
        snippetCount++;
      };

      await write(entry.slug, null, mainHtml);
      for (const example of examples) {
        const suffix = slugify(example.title);
        // "Default" or a heading that repeats the component name maps to the base name
        let name = !suffix || suffix === 'default' || suffix === entry.slug
          ? `${entry.slug}-default`
          : `${entry.slug}-${suffix.replace(new RegExp(`^${entry.slug}-`), '')}`;
        // e.g. Button's "Button group" example must not overwrite the Button Group component
        if (slugs.has(name)) name = `${name}-example`;
        await write(name, example.title, example.html);
      }
    }

    if (category !== 'guides' && record.examples.length === 0) {
      throw new Error(`${pageUrl(entry.slug, category)} has no non-empty HTML examples`);
    }
    catalog.components.push(record);
  }

  await fs.writeFile(path.join(OUT, 'catalog.json'), JSON.stringify(catalog, null, 2) + '\n');

  // The mirrored markup and docs are Basecoat's, so its MIT notice ships with them
  const license = await fetchText(`https://raw.githubusercontent.com/hunvreus/basecoat/${version}/LICENSE.md`);
  await fs.writeFile(path.join(OUT, 'LICENSE-basecoat.md'),
    `<!-- Applies to components/ (except components/combine/) and usage/, copied from ${SITE} -->\n\n${license.trim()}\n`);
  console.log(`Synced ${entries.length} pages and ${snippetCount} snippets from Basecoat ${version}.`);
  return catalog;
}

main().catch(error => {
  console.error(error.message);
  process.exit(1);
});
