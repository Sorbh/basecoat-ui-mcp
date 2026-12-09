<!-- Source: https://basecoatui.com/utils/scrollbar.md (Basecoat 1.4.5, MIT License) -->

# Scrollbar

Use `scrollbar` for a themed native scrollbar or `scrollbar scrollbar-thin` for a compact one.

```html
<ul class="scrollbar scrollbar-thin max-h-28 w-full overflow-y-auto rounded-md border p-3 text-sm leading-7" tabindex="0" aria-label="Project files">
  <li>README.md</li>
  <li>package.json</li>
  <li>index.html</li>
  <li>main.js</li>
  <li>styles.css</li>
  <li>LICENSE</li>
</ul>
```

## Usage

Set a height or width constraint and enable overflow on the same element as the scrollbar class. Every Basecoat style bundle includes it; in a selective build, import `basecoat-css/components/scrollbar.css`.

```html
<pre role="region" class="scrollbar max-h-48 overflow-auto" tabindex="0" aria-label="Build output"><code>Build finished in 1.2 seconds.</code></pre>
```

When upgrading from 1.1, replace `scrollbar-sm` with `scrollbar scrollbar-thin` in markup and `@apply` rules.

```css
@import "tailwindcss";
@import "basecoat-css/vega.css";

.file-list {
  @apply scrollbar scrollbar-thin max-h-28 overflow-y-auto;
}
```

Scrollbar visibility follows browser and operating system preferences. For horizontal scrolling and RTL examples, see [Scroll Area](https://basecoatui.com/components/scroll-area).

## Examples in Basecoat docs

| Class | Used on |
| --- | --- |
| `scrollbar` | [Code Block](https://basecoatui.com/components/code-block) and [Trace](https://basecoatui.com/components/trace) output, scrollable [Dialog](https://basecoatui.com/components/dialog) and [Sheet](https://basecoatui.com/components/sheet) content, and the [Carousel](https://basecoatui.com/components/carousel) fallback |
| `scrollbar scrollbar-thin` | Compact lists in [Select](https://basecoatui.com/components/select), [Combobox](https://basecoatui.com/components/combobox), and [Sidebar](https://basecoatui.com/components/sidebar) |
| Either size | Native [Scroll Area](https://basecoatui.com/components/scroll-area) viewports |

## Customization

`--scrollbar-thumb` and `--scrollbar-track` control the colors. Browsers that use WebKit scrollbar styling also use `--scrollbar-width`, `--scrollbar-sm-width`, and `--scrollbar-radius`. Browsers using native scrollbar sizing choose the thickness for `auto` and `thin`.
