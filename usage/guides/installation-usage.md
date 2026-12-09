<!-- Source: https://basecoatui.com/installation.md (Basecoat 1.4.5, MIT License) -->

# Installation

Basecoat can be used from a CDN or installed with npm. Use the CDN for simple static pages and prototypes. Use npm when your project already has a Tailwind CSS build step.

## CDN

  1. **Add the stylesheet**

   Use the default bundled stylesheet. It is an alias for the Vega style bundle.

   ```html
   <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/basecoat-css@1.4.5/dist/basecoat.cdn.min.css" />
   ```

   You can also use one of the named style bundles: `vega`, `nova`, `maia`, `lyra`, `mira`, `luma`, `sera`, or `rhea`.

   ```html
   <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/basecoat-css@1.4.5/dist/basecoat-maia.cdn.min.css" />
   ```
  2. **Add JavaScript when needed**

   Most components are CSS-only. Interactive components need JavaScript. Use the all-in-one bundle when file size is not a concern.

   ```html
   <script src="https://cdn.jsdelivr.net/npm/basecoat-css@1.4.5/dist/js/all.min.js" defer></script>
   ```

   Or load the Basecoat runtime once, then only the component scripts you use.

   ```html
   <script src="https://cdn.jsdelivr.net/npm/basecoat-css@1.4.5/dist/js/basecoat.min.js" defer></script>
   <script src="https://cdn.jsdelivr.net/npm/basecoat-css@1.4.5/dist/js/dropdown-menu.min.js" defer></script>
   <script src="https://cdn.jsdelivr.net/npm/basecoat-css@1.4.5/dist/js/select.min.js" defer></script>
   ```
  3. **Use the markup**

```html
<button class="btn">Button</button>
<div class="card">
  <header>
    <h3>Card title</h3>
    <p>Card description.</p>
  </header>
  <section>Card content.</section>
</div>
```

> **Icons are not bundled**
> Basecoat examples use inline Lucide SVGs, but Basecoat does not ship an icon package. Copy SVGs into your markup or install your preferred icon library. See [Customization > Icons](https://basecoatui.com/customization#icons).

### CDN files

| File | Description |
| --- | --- |
| `dist/basecoat.cdn.min.css` | Default standalone CDN stylesheet. Alias for the Vega style. |
| `dist/basecoat-{style}.cdn.min.css` | Standalone CDN stylesheet for `vega`, `nova`, `maia`, `lyra`, `mira`, `luma`, `sera`, or `rhea`. |
| `dist/basecoat-base.cdn.min.css` | Base tokens, utilities, and component structure without a style pack. |
| `dist/basecoat-compat.cdn.min.css` | Optional pre-1.0 compatibility aliases. Load after Basecoat. |
| `dist/typeset.cdn.min.css` | Optional Typeset stylesheet for semantic HTML and rendered Markdown. Load after Basecoat. |
| `dist/basecoat.bundle.css` | Uncompiled single-file source for use with your own Tailwind build. Alias for the Vega style. |
| `dist/basecoat-{style}.bundle.css` | Uncompiled single-file source for use with your own Tailwind build, for `vega`, `nova`, `maia`, `lyra`, `mira`, `luma`, `sera`, or `rhea`. |
| `dist/basecoat-base.bundle.css` | Uncompiled single-file base tokens, utilities, and component structure without a style pack. |
| `dist/js/all.min.js` | Basecoat runtime and components with no external JavaScript dependencies. |
| `dist/js/basecoat.min.js` | Runtime only. Load once before individual component scripts. |
| `dist/js/{component}.min.js` | Individual JavaScript component file. |

### Tailwind utilities with the CDN

The CDN stylesheets only include the utilities Basecoat uses, so classes like `bg-primary` or `text-muted-foreground` are not available. If you add the [Tailwind Play CDN](https://tailwindcss.com/docs/installation/play-cdn) for utilities, map Basecoat's theme tokens to Tailwind colors and restore the border color after Tailwind's preflight. Load this after the Basecoat stylesheet.

```html
<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
<style type="text/tailwindcss">
  @theme inline {
    --color-background: var(--background);
    --color-foreground: var(--foreground);
    --color-primary: var(--primary);
    --color-primary-foreground: var(--primary-foreground);
    --color-muted: var(--muted);
    --color-muted-foreground: var(--muted-foreground);
    --color-accent: var(--accent);
    --color-accent-foreground: var(--accent-foreground);
    --color-border: var(--border);
  }
  @layer base {
    *, ::before, ::after { border-color: var(--border); }
  }
</style>
```

Add any other tokens you use the same way, for example `--color-destructive: var(--destructive);`. The Play CDN is meant for prototypes. For production, use the [Tailwind CLI with a bundle file](#npm) instead.

## NPM

  1. **Install Tailwind CSS**

   Use Tailwind CSS 4.3 or later to compile Basecoat’s source stylesheets. The prebuilt CDN stylesheets work without a Tailwind build.

   [Follow the Tailwind CSS installation guide](https://tailwindcss.com/docs/installation).
  2. **Install Basecoat**

   **npm**

```bash
npm install basecoat-css
```

   **pnpm**

```bash
pnpm add basecoat-css
```

   **bun**

```bash
bun add basecoat-css
```

   **yarn**

```bash
yarn add basecoat-css
```

   If you are not using a bundler, copy or serve compiled `.cdn.min.css` files and the JavaScript files you need from `node_modules/basecoat-css/dist`.
  3. **Add CSS**

   For a browser-ready stylesheet, copy a compiled CDN bundle from the package and include it in your page. The default bundle uses the Vega style.

```html
<link rel="stylesheet" href="/assets/basecoat.cdn.min.css" />
```

   You can also use one of the named style bundles: `vega`, `nova`, `maia`, `lyra`, `mira`, `luma`, `sera`, or `rhea`.

```html
<link rel="stylesheet" href="/assets/basecoat-maia.cdn.min.css" />
```

   If your build tool supports CSS package imports, import Tailwind and then one Basecoat bundle.

```css
@import "tailwindcss";
@import "basecoat-css";
```

   Or import a named style bundle.

```css
@import "tailwindcss";
@import "basecoat-css/maia";
```

   > **Using the Tailwind CLI without npm?**
   > Download a single-file bundle, for example <a href="https://cdn.jsdelivr.net/npm/basecoat-css@1.4.5/dist/basecoat-maia.bundle.css">basecoat-maia.bundle.css</a>. Save it next to your CSS and import it after Tailwind: `@import "tailwindcss"; @import "./basecoat-maia.bundle.css";`. Use `basecoat.bundle.css` for the default Vega style.

   > **Stylesheet order matters**
   > Load Basecoat after any stylesheet that includes Tailwind base/preflight. Loading another full Tailwind build after Basecoat can reset borders, inputs, and other component defaults.
  4. **Add JavaScript when needed**

   Most components are CSS-only. Interactive components need JavaScript. Include the all-in-one script when file size is not a concern.

```html
<script src="/assets/js/all.min.js" defer></script>
```

   Or include the Basecoat runtime once, then only the component scripts you use.

```html
<script src="/assets/js/basecoat.min.js" defer></script>
<script src="/assets/js/dropdown-menu.min.js" defer></script>
<script src="/assets/js/select.min.js" defer></script>
```

   If your build tool supports JavaScript package imports, use the all-in-one import:

```js
import "basecoat-css/all";
```

   Or import the runtime once, then individual components.

```js
import "basecoat-css/basecoat";
import "basecoat-css/dropdown-menu";
import "basecoat-css/select";
```

### Templates

See [Templates](https://basecoatui.com/templates) for installation, macros, and arguments.

### CSS imports

| Import | Description |
| --- | --- |
| `basecoat-css` | Default full stylesheet. Alias for `basecoat-css/vega`. |
| `basecoat-css/{style}` | Full stylesheet for `vega`, `nova`, `maia`, `lyra`, `mira`, `luma`, `sera`, or `rhea`. |
| `basecoat-css/base` | Base tokens, utilities, and component structure without a style pack. Use this before a custom style. |
| `basecoat-css/base/base.css` | Base tokens and base-layer rules without component structure. Use with individual component imports and a style pack. |
| `basecoat-css/components` | All component structure without a style pack. |
| `basecoat-css/components/button` | Individual component CSS. Replace `button` with any component file. |
| `basecoat-css/styles/maia` | Individual style-pack CSS. Use with `basecoat-css/base` or `basecoat-css/components`. |
| `basecoat-css/all.css` | Alias for `basecoat-css`, the default Vega stylesheet. It does not include the other style packs. |
| `basecoat-css/compat` | Optional pre-1.0 compatibility aliases. Load after Basecoat. |
| `basecoat-css/typeset.css` | Optional Typeset stylesheet. Import after a Basecoat style bundle. |

### Template files

| Path | Description |
| --- | --- |
| `node_modules/basecoat-css/templates/nunjucks` | Nunjucks templates. |
| `node_modules/basecoat-css/templates/jinja` | Jinja templates. |

### JavaScript imports

| Import | Description |
| --- | --- |
| `basecoat-css/all` | Basecoat runtime and components with no external JavaScript dependencies. |
| `basecoat-css/basecoat` | Runtime only. Import once before individual component scripts. |
| `basecoat-css/accordion` | Accordion controller. |
| `basecoat-css/carousel` | Optional Carousel previous/next controls. |
| `basecoat-css/chart` | Chart helper. Load Chart.js separately. |
| `basecoat-css/code-block` | Optional Code Block copy buttons. |
| `basecoat-css/combobox` | Combobox controller. |
| `basecoat-css/command` | Command controller. |
| `basecoat-css/context-menu` | Context Menu controller. |
| `basecoat-css/date-picker` | Calendar and Date Picker helper. Load Flatpickr separately. Date Picker also uses Popover. |
| `basecoat-css/drawer` | Drawer and Sheet controller. |
| `basecoat-css/dropdown-menu` | Dropdown Menu controller. |
| `basecoat-css/input-otp` | Input OTP visual slots and editing. |
| `basecoat-css/menubar` | Menubar controller. |
| `basecoat-css/navigation-menu` | Navigation Menu controller. |
| `basecoat-css/popover` | Popover controller. |
| `basecoat-css/range` | Slider/range controller. |
| `basecoat-css/resizable` | Resizable controller. |
| `basecoat-css/select` | Select controller. |
| `basecoat-css/sidebar` | Sidebar controller. |
| `basecoat-css/tabs` | Tabs controller. |
| `basecoat-css/toast` | Toast controller. |

## JavaScript components

These components need JavaScript for behavior:

- [Accordion](https://basecoatui.com/components/accordion)
- [Carousel](https://basecoatui.com/components/carousel) (optional buttons; native scrolling works without JavaScript)
- [Code Block](https://basecoatui.com/components/code-block) (copy buttons)
- [Combobox](https://basecoatui.com/components/combobox)
- [Command](https://basecoatui.com/components/command)
- [Context Menu](https://basecoatui.com/components/context-menu)
- [Drawer](https://basecoatui.com/components/drawer)
- [Dropdown Menu](https://basecoatui.com/components/dropdown-menu)
- [Input OTP](https://basecoatui.com/components/input-otp) (visual slots)
- [Menubar](https://basecoatui.com/components/menubar)
- [Navigation Menu](https://basecoatui.com/components/navigation-menu)
- [Popover](https://basecoatui.com/components/popover)
- [Resizable](https://basecoatui.com/components/resizable)
- [Select](https://basecoatui.com/components/select)
- [Sheet](https://basecoatui.com/components/sheet) (uses the Drawer script)
- [Sidebar](https://basecoatui.com/components/sidebar)
- [Slider](https://basecoatui.com/components/slider)
- [Tabs](https://basecoatui.com/components/tabs)
- [Theme Switcher](https://basecoatui.com/components/theme-switcher)
- [Toast](https://basecoatui.com/components/toast)

[Chart](https://basecoatui.com/components/chart) uses Chart.js and the opt-in `chart.js` helper. [Calendar](https://basecoatui.com/components/calendar) and [Date Picker](https://basecoatui.com/components/date-picker) use Flatpickr and the opt-in `date-picker.js` helper. Every Basecoat style bundle includes their CSS.

Each component page shows the minimal scripts or imports required for that component.

### JavaScript lifecycle

Basecoat initializes registered components on page load and when new DOM is inserted.

Use `window.basecoat.initAll()` after manually inserting HTML that contains Basecoat components. It only initializes components that are not already initialized.

Use `window.basecoat.initAll({ force: true })` when a framework or navigation library restores previously initialized DOM from a cache, such as an HTMX history restore. Force mode destroys existing component instances before reinitializing them, so it also resets transient state such as open menus, focus state, and active interactions.

#### Deferring mutations

Use `window.basecoat.deferMutations()` when a library updates the DOM in steps, such as a swap followed by a settle phase, and components should initialize once the DOM is final.

```js
const release = window.basecoat.deferMutations();
try {
  await updateDOMAndSettle();
} finally {
  release();
}
```

- While a lease is held, Basecoat keeps observing the DOM but waits to initialize or clean up components. Each call returns its own release function. Repeated calls to the same release function are safe.
- When the last lease is released, Basecoat destroys components that are still detached and initializes added components that are still in the document.
- Page-load initialization, `init()`, `initAll()` and `refresh()` are not deferred.

Unlike `stop()`, deferral keeps the removals Basecoat needs for cleanup. If the observer is stopped when the last lease is released, Basecoat cleans up detached components and discards queued additions. Call `start()` and `initAll()` to initialize them later. Restarting the observer before release also processes queued additions at release.

## Using Basecoat with AI

Give your agent the [Markdown index](https://basecoatui.com/llms.txt) to look up individual components, or the [full reference](https://basecoatui.com/llms-full.txt) for tools that accept a single file. Replace `[feature]` in this prompt with what you want to build.

```text
Build [feature] using Basecoat in this project's existing stack.
Check the installed basecoat-css version, style pack, and JavaScript setup.
Read https://basecoatui.com/llms.txt and fetch the Markdown pages for the components you need.
Start from their HTML examples and preserve the documented structure and ARIA attributes.
```

To reuse these instructions in a supported coding agent, install the [Basecoat skill](https://github.com/hunvreus/basecoat/tree/main/skills/basecoat) from your project directory.

```sh
npx skills add hunvreus/basecoat --skill basecoat
```

## Compatibility

Basecoat 1.0 introduces new style packs and a smaller public API based on root classes plus semantic HTML and documented attributes. If you need pre-1.0 class aliases while migrating, load the compatibility stylesheet after your Basecoat stylesheet.

```css
@import "tailwindcss";
@import "basecoat-css";
@import "basecoat-css/compat";
```

The compatibility stylesheet is intended for the default Basecoat style. It is not a separate style pack.
