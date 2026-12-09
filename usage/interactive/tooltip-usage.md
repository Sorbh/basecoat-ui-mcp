<!-- Source: https://basecoatui.com/components/tooltip.md (Basecoat 1.4.5, MIT License) -->

# Tooltip

```html
<button type="button" class="btn" data-variant="outline" data-tooltip="Save a copy">Add to library</button>
```

## Usage

  1. **Include CSS**

   Import Tailwind and one full Basecoat style bundle.

```css
@import "tailwindcss";
@import "basecoat-css/vega.css";
```

   Or import the base CSS, the component CSS files used in the examples, and one style pack.

```css
@import "tailwindcss";
@import "basecoat-css/base/base.css";
@import "basecoat-css/components/button.css";
@import "basecoat-css/components/tooltip.css";
@import "basecoat-css/styles/vega.css";
```

   Using CDN or bundler imports? See the [Installation page](https://basecoatui.com/installation).
  2. **Add your tooltip HTML**

   For a short, redundant visual hint, add `data-tooltip` to the trigger element. Use `data-side` and `data-align` to change the position:

   - `data-tooltip`: Tooltip text.
   - `data-side` `Optional`: `top`, `bottom`, `left`, `right`, `inline-start`, or `inline-end`. Defaults to `top`.
   - `data-align` `Optional`: `start`, `center`, or `end`. Defaults to `center`.

   Attribute-based hints are CSS-only and text-only. Give icon-only controls an accessible name and keep essential instructions available independently of the hint. This intentionally differs from shadcn/ui's composed tooltip content, which can render arbitrary markup and uses a portal.

```html
<button class="btn" data-variant="outline" data-tooltip="Tooltip text" data-side="bottom" data-align="center">Bottom</button>
```

## Examples

### Default

```html
<button class="btn" data-variant="outline" data-tooltip="Default tooltip">Default</button>
```

### Long text

Tooltips stay on one line and truncate with an ellipsis when the text exceeds the maximum width. This intentionally differs from shadcn/ui's multiline tooltip content.

```html
<button class="btn" data-variant="outline" data-tooltip="A tooltip with enough text to exceed the default maximum width and demonstrate truncation">Hover</button>
```

### Sides

```html
<div class="flex flex-wrap gap-2">
  <button class="btn" data-variant="outline" data-tooltip="Tooltip" data-side="inline-start">Inline Start</button>
  <button class="btn" data-variant="outline" data-tooltip="Tooltip" data-side="top">Top</button>
  <button class="btn" data-variant="outline" data-tooltip="Tooltip" data-side="bottom">Bottom</button>
  <button class="btn" data-variant="outline" data-tooltip="Tooltip" data-side="inline-end">Inline End</button>
</div>
```

### Icon button

```html
<button class="btn" data-variant="ghost" data-size="icon" data-tooltip="Additional information" aria-label="Info"><svg class="lucide lucide-info" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg></button>
```

### Disabled button

```html
<span class="inline-block" data-tooltip="This feature is currently unavailable"> <button class="btn" data-variant="outline" disabled>Disabled</button></span>
```

### Link

```html
<a href="#" class="text-primary text-sm underline-offset-4 hover:underline" data-tooltip="Click to read the documentation">Learn more</a>
```

### RTL

```html
<div dir="rtl" class="flex gap-2">
  <button class="btn" data-variant="outline" data-tooltip="تلميح" data-side="inline-start">Inline Start</button>
  <button class="btn" data-variant="outline" data-tooltip="تلميح" data-side="inline-end">Inline End</button>
</div>
```
