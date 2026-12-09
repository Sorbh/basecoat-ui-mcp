#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const pkg = JSON.parse(await fs.readFile(path.join(__dirname, 'package.json'), 'utf-8'));
// Names, categories and descriptions of every upstream page, written by scripts/sync-upstream.mjs
const catalog = JSON.parse(await fs.readFile(path.join(__dirname, 'catalog.json'), 'utf-8'));
const BASECOAT_VERSION = catalog.basecoatVersion;
const CDN = `https://cdn.jsdelivr.net/npm/basecoat-css@${BASECOAT_VERSION}/dist`;
const catalogByName = Object.fromEntries(catalog.components.map(entry => [entry.name, entry]));
// Snippet name -> the upstream page it came from (e.g. "button-group-example" -> "button")
const snippetOwner = Object.fromEntries(
  catalog.components.flatMap(entry => entry.examples.map(example => [example, entry.name]))
);

const USAGE_ALIASES = {
  dropdown: 'dropdown-menu',
  'dialog-alert': 'alert-dialog',
  form: 'field',
  fieldset: 'field',
  radio: 'radio-group',
  typography: 'typeset',
  prose: 'typeset',
  datepicker: 'date-picker',
  otp: 'input-otp',
  splitter: 'resizable',
  'context': 'context-menu',
  setup: 'installation',
  install: 'installation',
  theme: 'customization',
  theming: 'customization',
  macros: 'templates',
  jinja: 'templates',
  nunjucks: 'templates',
};

// Snippet names from earlier releases of this package, mapped to the closest upstream example
const COMPONENT_ALIASES = {
  'alert-error': 'alert-destructive',
  'alert-success': 'alert-basic',
  'badge-primary': 'badge',
  'badge-secondary': 'badge-variants',
  'badge-outline': 'badge-variants',
  'badge-destructive': 'badge-variants',
  'dialog-modal': 'dialog',
  'button-primary': 'button-default',
  'button-small': 'button-size',
  'button-large': 'button-size',
  'button-icon-large': 'button-size',
  'button-icon-small-destructive': 'button-icon',
  'button-loading': 'button-spinner',
  'button-group-vertical': 'button-group-orientation',
  'checkbox-with-label': 'checkbox-basic',
  'checkbox-with-description': 'checkbox-description',
  'switch-with-description': 'switch-description',
  'radio': 'radio-group',
  'radio-single': 'radio-group',
  'field-invalid': 'field-validation-and-errors',
  'field-with-description': 'field-input',
  'fieldset': 'field-fieldset',
  'form-container': 'input-form',
  'input-with-label': 'input-field',
  'input-group-with-button': 'input-group-button',
  'input-group-with-icon': 'input-group-icon',
  'select-custom': 'select',
  'command-dialog': 'command-basic',
  'drawer-side': 'drawer-sides',
  'dropdown': 'dropdown-menu',
  'tooltip-basic': 'tooltip-default',
  'tooltip-bottom': 'tooltip-sides',
  'tooltip-right': 'tooltip-sides',
  'avatar-fallback': 'avatar-basic',
  'avatar-small': 'avatar-sizes',
  'avatar-medium': 'avatar-sizes',
  'avatar-large': 'avatar-sizes',
  'card-basic': 'card',
  'card-with-icon': 'card',
  'item-variants': 'item-variant',
  'skeleton-profile': 'skeleton-avatar',
};

const STYLE_PACKS = ['vega', 'nova', 'maia', 'lyra', 'mira', 'luma', 'sera', 'rhea'];
const SETUP_EXTRAS = {
  'date-picker': [
    '<!-- Calendar / Date Picker: Flatpickr (not deferred, so locale scripts such as l10n/ar.js can register on it), then date-picker.js after all.min.js -->',
    '<script src="https://cdn.jsdelivr.net/npm/flatpickr@4.6.13/dist/flatpickr.min.js"></script>',
    `<script src="${CDN}/js/date-picker.min.js" defer></script>`,
  ],
  chart: [
    '<!-- Chart: Chart.js, then chart.js after all.min.js -->',
    '<script src="https://cdn.jsdelivr.net/npm/chart.js@4.6.1/dist/chart.umd.min.js" defer></script>',
    `<script src="${CDN}/js/chart.min.js" defer></script>`,
  ],
  typeset: [
    '<!-- Typeset: prose styles for rendered Markdown, used with class="typeset" -->',
    `<link rel="stylesheet" href="${CDN}/typeset.cdn.min.css">`,
  ],
};

async function listCategories(baseDir) {
  try {
    const entries = await fs.readdir(path.join(__dirname, baseDir), { withFileTypes: true });
    return entries.filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
  } catch (error) {
    return [];
  }
}

class BasecoatMCPServer {
  constructor() {
    this.server = new Server(
      {
        name: 'basecoat-ui',
        version: pkg.version,
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.setupToolHandlers();
  }

  async getComponentsList() {
    const categories = await listCategories('components');
    const components = {};

    for (const category of categories) {
      const categoryPath = path.join(__dirname, 'components', category);
      try {
        const files = await fs.readdir(categoryPath);
        const htmlFiles = files
          .filter(file => file.endsWith('.html'))
          .sort()
          .map(file => ({
            name: file.replace('.html', ''),
            category: category,
            file: file
          }));

        if (htmlFiles.length > 0) {
          components[category] = htmlFiles;
        }
      } catch (error) {
        console.error(`Error reading category ${category}:`, error.message);
      }
    }

    return components;
  }

  async getComponent(componentName) {
    const components = await this.getComponentsList();

    // Accept "category/name" to disambiguate components that share a name
    const [categoryFilter, requested] = componentName.includes('/')
      ? componentName.split('/', 2)
      : [null, componentName];
    const all = Object.entries(components);
    const exists = all.some(([, list]) => list.some(comp => comp.name === requested));
    const name = !exists && COMPONENT_ALIASES[requested] ? COMPONENT_ALIASES[requested] : requested;

    // Prefer the requested category, but fall back to any category since components move between releases
    const ordered = categoryFilter
      ? [...all.filter(([category]) => category === categoryFilter), ...all.filter(([category]) => category !== categoryFilter)]
      : all;
    for (const [category, categoryComponents] of ordered) {
      const component = categoryComponents.find(comp => comp.name === name);
      if (component) {
        const filePath = path.join(__dirname, 'components', category, component.file);
        try {
          const content = await fs.readFile(filePath, 'utf-8');
          return {
            name: name,
            requested: requested,
            category: category,
            html: content.trim(),
            file: component.file
          };
        } catch (error) {
          throw new Error(`Failed to read component file: ${error.message}`);
        }
      }
    }

    const suggestions = (await this.searchComponents(requested)).slice(0, 8).map(result => result.name);
    throw new Error(`Component '${componentName}' not found.${suggestions.length ? ` Did you mean: ${suggestions.join(', ')}?` : ' Use list_components or search_components.'}`);
  }

  async getUsageDocumentation(componentName) {
    const usageCategories = await listCategories('usage');

    // Try the exact name first, then an alias, then drop trailing variant
    // segments so "button-primary" falls back to "button"
    const candidates = [];
    const normalized = componentName.toLowerCase().trim().replace(/\s+/g, '-');
    if (snippetOwner[normalized]) candidates.push(snippetOwner[normalized]);
    const parts = normalized.split('-');
    for (let i = parts.length; i > 0; i--) {
      const candidate = parts.slice(0, i).join('-');
      candidates.push(candidate);
      if (USAGE_ALIASES[candidate]) candidates.push(USAGE_ALIASES[candidate]);
    }

    for (const candidate of candidates) {
      for (const category of usageCategories) {
        const usagePath = path.join(__dirname, 'usage', category, `${candidate}-usage.md`);

        try {
          const content = await fs.readFile(usagePath, 'utf-8');
          return {
            component: candidate,
            category: category,
            documentation: content.trim()
          };
        } catch (error) {
          // Continue to next category
          continue;
        }
      }
    }

    throw new Error(`Usage documentation for '${componentName}' not found`);
  }

  async getSetupCode(style = 'vega', requestedExtras = []) {
    const extras = [...new Set(requestedExtras)];
    if (!STYLE_PACKS.includes(style)) {
      throw new Error(`Unknown style '${style}'. Available styles: ${STYLE_PACKS.join(', ')}`);
    }
    const unknown = extras.filter(extra => !SETUP_EXTRAS[extra]);
    if (unknown.length) {
      throw new Error(`Unknown extras: ${unknown.join(', ')}. Available extras: ${Object.keys(SETUP_EXTRAS).join(', ')}`);
    }

    const setupPath = path.join(__dirname, 'scripts', 'setup.html');
    try {
      const content = await fs.readFile(setupPath, 'utf-8');
      // Style packs are standalone bundles, so swap the default bundle instead of adding a second one
      const stylesheet = style === 'vega' ? 'basecoat.cdn.min.css' : `basecoat-${style}.cdn.min.css`;
      let setup = content.trim()
        .replaceAll(/basecoat-css@\d+\.\d+\.\d+/g, `basecoat-css@${BASECOAT_VERSION}`)
        .replace('/dist/basecoat.cdn.min.css', `/dist/${stylesheet}`);
      for (const extra of extras) {
        setup += `\n\n${SETUP_EXTRAS[extra].join('\n')}`;
      }
      return setup;
    } catch (error) {
      throw new Error(`Failed to read setup code: ${error.message}`);
    }
  }

  async getThemeScript() {
    const themePath = path.join(__dirname, 'scripts', 'theme-script.html');
    try {
      const content = await fs.readFile(themePath, 'utf-8');
      return content.trim();
    } catch (error) {
      throw new Error(`Failed to read theme script: ${error.message}`);
    }
  }

  async searchComponents(query) {
    const components = await this.getComponentsList();
    const results = [];
    const terms = query.toLowerCase().split(/[\s,]+/).filter(Boolean);
    if (terms.length === 0) return results;

    for (const [category, categoryComponents] of Object.entries(components)) {
      for (const component of categoryComponents) {
        const name = component.name.toLowerCase();
        const entry = catalogByName[component.name];
        const description = `${entry?.title ?? ''} ${entry?.description ?? ''}`.toLowerCase();

        let match = null;
        if (terms.every(term => name.includes(term))) match = 'name';
        else if (description && terms.every(term => description.includes(term) || name.includes(term))) match = 'description';
        else if (terms.every(term => category.includes(term))) match = 'category';

        if (match) {
          results.push({ name: component.name, category, file: component.file, match });
        }
      }
    }

    const rank = { name: 0, description: 1, category: 2 };
    return results.sort((a, b) => rank[a.match] - rank[b.match] || a.name.length - b.name.length);
  }

  // Groups snippet files under the upstream component they belong to
  groupByComponent(category, categoryComponents) {
    const roots = catalog.components
      .filter(entry => entry.category === category)
      .map(entry => entry.name)
      .sort((a, b) => b.length - a.length);
    const groups = new Map();
    for (const component of categoryComponents) {
      const root = snippetOwner[component.name]
        ?? roots.find(r => component.name === r || component.name.startsWith(`${r}-`))
        ?? component.name;
      if (!groups.has(root)) groups.set(root, []);
      groups.get(root).push(component.name);
    }
    return [...groups].sort(([a], [b]) => a.localeCompare(b));
  }

  formatCategory(category, categoryComponents) {
    let output = '';
    for (const [root, names] of this.groupByComponent(category, categoryComponents)) {
      const description = catalogByName[root]?.description;
      output += `- **${root}**${description ? ` — ${description}` : ''}\n`;
      const variants = names.filter(name => name !== root);
      if (variants.length) output += `  - examples: ${variants.join(', ')}\n`;
    }
    return output;
  }

  async getComponentsByCategory(category) {
    const components = await this.getComponentsList();

    if (!components[category]) {
      throw new Error(`Category '${category}' not found. Available categories: ${Object.keys(components).join(', ')}`);
    }

    return {
      category: category,
      components: components[category]
    };
  }

  setupToolHandlers() {
    this.server.setRequestHandler(ListToolsRequestSchema, async () => {
      return {
        tools: [
          {
            name: 'get_component',
            description: 'Get the HTML for a Basecoat component or one of its examples',
            inputSchema: {
              type: 'object',
              properties: {
                name: {
                  type: 'string',
                  description: 'Snippet name from list_components (e.g., "button", "button-outline", "date-picker-range-picker", "sidebar"), optionally prefixed with its category (e.g., "navigation/pagination")',
                },
              },
              required: ['name'],
            },
          },
          {
            name: 'list_components',
            description: 'List all Basecoat components by category, with a short description and the names of their example snippets',
            inputSchema: {
              type: 'object',
              properties: {},
            },
          },
          {
            name: 'get_usage',
            description: 'Get the full Basecoat documentation page for a component, utility or guide: HTML structure, JavaScript API, events and examples',
            inputSchema: {
              type: 'object',
              properties: {
                component: {
                  type: 'string',
                  description: 'Component, utility or guide name (e.g., "button", "date-picker", "navigation-menu", "scroll-fade", "installation", "customization", "templates")',
                },
              },
              required: ['component'],
            },
          },
          {
            name: 'get_setup',
            description: 'Get Basecoat CDN setup code for the HTML <head>',
            inputSchema: {
              type: 'object',
              properties: {
                style: {
                  type: 'string',
                  enum: STYLE_PACKS,
                  description: 'Style pack to load (default: "vega"). Each style is a standalone bundle.',
                },
                extras: {
                  type: 'array',
                  items: { type: 'string', enum: Object.keys(SETUP_EXTRAS) },
                  description: 'Opt-in add-ons not included in all.min.js: "date-picker" (Calendar and Date Picker, loads Flatpickr), "chart" (loads Chart.js), "typeset" (prose styles for Markdown).',
                },
              },
            },
          },
          {
            name: 'get_theme_script',
            description: 'Get theme switcher script for dark/light mode',
            inputSchema: {
              type: 'object',
              properties: {},
            },
          },
          {
            name: 'search_components',
            description: 'Search components by name, category or description',
            inputSchema: {
              type: 'object',
              properties: {
                query: {
                  type: 'string',
                  description: 'Search term (e.g., "button", "date", "menu", "chat")',
                },
              },
              required: ['query'],
            },
          },
          {
            name: 'get_category',
            description: 'Get all components in a specific category',
            inputSchema: {
              type: 'object',
              properties: {
                category: {
                  type: 'string',
                  description: 'Category name (combine, conversation, feedback, forms, interactive, layout, navigation, utils)',
                },
              },
              required: ['category'],
            },
          },
        ],
      };
    });

    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      try {
        switch (name) {
          case 'get_component': {
            const component = await this.getComponent(args.name);
            return {
              content: [
                {
                  type: 'text',
                  text: `# ${component.name}\n\n${component.requested !== component.name ? `_"${component.requested}" was renamed; showing "${component.name}"._\n\n` : ''}**Category:** ${component.category}\n**File:** ${component.file}\n\n## HTML Code\n\`\`\`html\n${component.html}\n\`\`\`${component.category === 'combine' ? '' : `\n\nFull docs: get_usage("${snippetOwner[component.name] ?? component.name}")`}`,
                },
              ],
            };
          }

          case 'list_components': {
            const components = await this.getComponentsList();
            let output = `# Basecoat UI Components (v${BASECOAT_VERSION})\n\nPass any bold name or example name to get_component. For full docs, pass the bold name to get_usage (Combine entries are hand-written pages with no docs). Guides: installation, customization, templates.\n\n`;

            for (const [category, categoryComponents] of Object.entries(components)) {
              output += `## ${category.charAt(0).toUpperCase() + category.slice(1)}\n\n`;
              output += this.formatCategory(category, categoryComponents);
              output += '\n';
            }

            return {
              content: [
                {
                  type: 'text',
                  text: output,
                },
              ],
            };
          }

          case 'get_usage': {
            const usage = await this.getUsageDocumentation(args.component);
            return {
              content: [
                {
                  type: 'text',
                  text: usage.documentation,
                },
              ],
            };
          }

          case 'get_setup': {
            const setupCode = await this.getSetupCode(args?.style, args?.extras ?? []);
            return {
              content: [
                {
                  type: 'text',
                  text: `# Basecoat CSS Setup (v${BASECOAT_VERSION})\n\nAdd this to your HTML \`<head>\` section:\n\n\`\`\`html\n${setupCode}\n\`\`\`\n\nThe Tailwind Play CDN block is for prototypes; for production use a Tailwind build with \`@import "basecoat-css";\` (see get_usage("installation")).`,
                },
              ],
            };
          }

          case 'get_theme_script': {
            const themeScript = await this.getThemeScript();
            return {
              content: [
                {
                  type: 'text',
                  text: `# Theme Switcher\n\nAdd this to enable dark/light mode switching:\n\n\`\`\`html\n${themeScript}\n\`\`\``,
                },
              ],
            };
          }

          case 'search_components': {
            const results = await this.searchComponents(args.query);
            let output = `# Search Results for "${args.query}"\n\n`;

            if (results.length === 0) {
              output += 'No components found matching your search.\n';
            } else {
              output += `Found ${results.length} matching component(s):\n\n`;
              for (const result of results) {
                output += `- **${result.name}** (${result.category}) - matched by ${result.match}\n`;
              }
            }

            return {
              content: [
                {
                  type: 'text',
                  text: output,
                },
              ],
            };
          }

          case 'get_category': {
            const categoryData = await this.getComponentsByCategory(args.category);
            let output = `# ${categoryData.category.charAt(0).toUpperCase() + categoryData.category.slice(1)} Components\n\n`;

            output += this.formatCategory(categoryData.category, categoryData.components);

            return {
              content: [
                {
                  type: 'text',
                  text: output,
                },
              ],
            };
          }

          default:
            throw new Error(`Unknown tool: ${name}`);
        }
      } catch (error) {
        return {
          content: [
            {
              type: 'text',
              text: `Error: ${error.message}`,
            },
          ],
          isError: true,
        };
      }
    });
  }

  async run() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('Basecoat MCP server running on stdio');
  }
}

const server = new BasecoatMCPServer();
server.run().catch(console.error);