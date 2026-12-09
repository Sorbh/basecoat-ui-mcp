<!-- Source: https://basecoatui.com/utils/transition-details.md (Basecoat 1.4.5, MIT License) -->

# Transition Details

Animate the height of a native disclosure when it opens or closes. The browser handles pointer and keyboard interaction.

```html
<details class="transition-details w-full rounded-lg border p-4">
  <summary>Build output</summary>
  <p class="pt-3 text-sm text-muted-foreground">Compiled 24 modules. All tests passed.</p>
</details>
```

## Usage

Full style bundles include this utility. In a selective build, import `basecoat-css/components/accordion.css`, `basecoat-css/components/sidebar.css`, or `basecoat-css/components/trace.css`.

Add `transition-details` to the `<details>` itself. The summary stays visible throughout the transition.

```html
<details class="transition-details">
  <summary>Build output</summary>
  <p>Compiled 24 modules. All tests passed.</p>
</details>
```

To use the same behavior from a Tailwind stylesheet after importing Basecoat:

```css
.build-output {
  @apply transition-details;
}
```

## Where Basecoat uses it

[Accordion](https://basecoatui.com/components/accordion) items and [Sidebar](https://basecoatui.com/components/sidebar) submenus also fade the panel. [Trace](https://basecoatui.com/components/trace) animates the panel height and turns its chevron. All three apply the utility internally.

Ordinary disclosures, including [Collapsible](https://basecoatui.com/components/collapsible), open instantly by default. Reduced motion disables the transition. Browsers without support for native disclosure height animation still open and close the content.
