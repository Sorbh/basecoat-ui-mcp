<!-- Source: https://basecoatui.com/components/separator.md (Basecoat 1.4.5, MIT License) -->

# Separator

> **No dedicated component**
> There is no dedicated Separator component in Basecoat.

```html
<div class="flex flex-col gap-4 text-sm">
  <div class="flex flex-col gap-1.5">
    <div class="leading-none font-medium">Basecoat</div>
    <div class="text-muted-foreground">Tailwind components for any web stack</div>
  </div>
  <hr role="separator" />
  <div>A set of components you can drop into any HTML page, styled like shadcn/ui.</div>
</div>
```

## Usage

  1. **Include CSS**

   Import Tailwind and one full Basecoat style bundle.

```css
@import "tailwindcss";
@import "basecoat-css/vega.css";
```

   Or import only the base CSS, which styles horizontal and vertical separators.

```css
@import "tailwindcss";
@import "basecoat-css/base/base.css";
```

   Separator is a native `<hr>` and has no dedicated component CSS file.

   Using CDN or bundler imports? See the [Installation page](https://basecoatui.com/installation).
  2. **Add your separator HTML**

   Use an `<hr>` with `role="separator"`. It renders as a 1px line in the `border` color, matching shadcn/ui's Separator.

```html
<hr role="separator" />
```

   If the separator is purely decorative, use `role="none"` instead so assistive technologies skip it. This is what shadcn/ui's `decorative` prop does.

```html
<hr role="none" />
```

## Examples

### Vertical

Add `aria-orientation="vertical"` for a vertical separator. It fills the height of its row.

```html
<div class="flex h-5 items-center gap-4 text-sm">
  <div>Blog</div>
  <hr role="separator" aria-orientation="vertical" />
  <div>Docs</div>
  <hr role="separator" aria-orientation="vertical" />
  <div>Source</div>
</div>
```

### Menu

Vertical separators between menu items with descriptions.

```html
<div class="flex items-center gap-2 text-sm md:gap-4">
  <div class="flex flex-col gap-1">
    <span class="font-medium">Settings</span>
    <span class="text-xs text-muted-foreground">Manage preferences</span>
  </div>
  <hr role="separator" aria-orientation="vertical" />
  <div class="flex flex-col gap-1">
    <span class="font-medium">Account</span>
    <span class="text-xs text-muted-foreground">Profile & security</span>
  </div>
  <hr role="separator" aria-orientation="vertical" class="hidden md:block" />
  <div class="hidden flex-col gap-1 md:flex">
    <span class="font-medium">Help</span>
    <span class="text-xs text-muted-foreground">Support & docs</span>
  </div>
</div>
```

### List

Horizontal separators between list items.

```html
<div class="flex flex-col gap-2 text-sm">
  <dl class="flex items-center justify-between">
    <dt>Item 1</dt>
    <dd class="text-muted-foreground">Value 1</dd>
  </dl>
  <hr role="separator" />
  <dl class="flex items-center justify-between">
    <dt>Item 2</dt>
    <dd class="text-muted-foreground">Value 2</dd>
  </dl>
  <hr role="separator" />
  <dl class="flex items-center justify-between">
    <dt>Item 3</dt>
    <dd class="text-muted-foreground">Value 3</dd>
  </dl>
</div>
```

### RTL

Separators follow document direction. Vertical separators use a logical inline-start border, so they need no changes.

```html
<div dir="rtl" class="flex flex-col gap-4 text-sm">
  <div class="flex flex-col gap-1.5">
    <div class="leading-none font-medium">Basecoat</div>
    <div class="text-muted-foreground">مكونات Tailwind لأي بيئة ويب</div>
  </div>
  <hr role="separator" />
  <div>مجموعة من المكونات يمكنك إضافتها إلى أي صفحة HTML، بتصميم مثل shadcn/ui.</div>
</div>
```
