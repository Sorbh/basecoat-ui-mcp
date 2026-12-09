<!-- Source: https://basecoatui.com/components/slider.md (Basecoat 1.4.5, MIT License) -->

# Slider

```html
<input
  type="range"
  aria-label="Level"
  class="input w-full"
  min="0"
  max="100"
  value="50"
/>
```

## Usage

  1. **Include CSS**

   Import Tailwind and one full Basecoat style bundle.

```css
@import "tailwindcss";
@import "basecoat-css/vega.css";
```

   Or import only the base CSS, Slider component CSS, and one style pack.

```css
@import "tailwindcss";
@import "basecoat-css/base/base.css";
@import "basecoat-css/components/range.css";
@import "basecoat-css/styles/vega.css";
```

   Slider uses the Range component CSS.

   Using CDN or bundler imports? See the [Installation page](https://basecoatui.com/installation).
  2. **Include JavaScript**

   Copy or serve the full Basecoat JavaScript bundle.

```html
<script src="/assets/js/all.min.js" defer></script>
```

   Or copy or serve the Basecoat runtime and Slider script.

```html
<script src="/assets/js/basecoat.min.js" defer></script>
<script src="/assets/js/range.min.js" defer></script>
```

   Using CDN or bundler imports? See the [Installation page](https://basecoatui.com/installation).
  3. **Add your slider HTML**

   Use a native `<input type="range" aria-label="Level" class="input">`. Include `range.js` so Basecoat can keep the filled track in sync with the input value.

```html
<input type="range" aria-label="Level" class="input w-full" min="0" max="100" value="50" />
```

### HTML structure

<dl>
  <dt><code>&lt;input type="range" class="input"&gt;</code></dt>
  <dd>Native range input styled as a slider. Width utilities such as <code>w-full</code> can be added directly.</dd>
</dl>

Basecoat intentionally uses the native range input. Unlike shadcn/ui's Base UI slider, it does not support multiple thumbs or vertical orientation.

Resetting the owning form restores the initial range value and fill.

## Examples

### Default

```html
<input type="range" aria-label="Level" class="input w-full" min="0" max="100" value="50" />
```

### Label

```html
<div class="grid w-full gap-1 max-w-sm">
  <div class="flex items-center justify-between gap-2">
    <label class="label" for="temperature">Temperature</label>
    <output class="text-sm text-muted-foreground" for="temperature">50</output>
  </div>
  <input
    id="temperature"
    type="range"
    class="input w-full"
    min="0"
    max="100"
    value="50"
    oninput="this.previousElementSibling.querySelector('output').value = this.value"
  />
</div>
```

### Disabled

```html
<input type="range" aria-label="Level" class="input w-full" min="0" max="100" value="50" disabled />
```

### RTL

```html
<input type="range" aria-label="المستوى" class="input w-full" min="0" max="100" value="50" dir="rtl" />
```
