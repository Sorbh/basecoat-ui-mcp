<!-- Source: https://basecoatui.com/utils/shimmer.md (Basecoat 1.4.5, MIT License) -->

# Shimmer

Sweep a highlight across text to indicate ongoing work. The gradient follows the text color.

```html
<p role="status" class="text-sm text-muted-foreground"><span class="shimmer">Checking the build…</span></p>
```

## Usage

Add `shimmer` to the text that should animate. Every Basecoat style bundle includes the class. In a selective build, import `basecoat-css/components/shimmer.css`. In a Tailwind stylesheet, use `@apply shimmer` to give an existing selector the same effect.

```html
<span class="shimmer">Checking the build…</span>
```

Set `--shimmer-duration` to change the length of a pass. The default is two seconds. The animation reverses in RTL and resolves to static text in reduced-motion and forced-colors modes.

## Customization

```css
.build-status {
  @apply shimmer;
  --shimmer-duration: 1.5s;
}
```

| Property | Controls |
| --- | --- |
| `--shimmer-duration` | Time for one pass |
| `--shimmer-color` | Highlight color, derived from the text color by default |
| `--shimmer-spread` | Width of the highlight |
| `--shimmer-angle` | Tilt of the highlight |

## Where Basecoat uses it

[Attachment](https://basecoatui.com/components/attachment) applies shimmer automatically to the filename while a file is uploading or processing. [Marker](https://basecoatui.com/components/marker), [Message](https://basecoatui.com/components/message), and [Trace](https://basecoatui.com/components/trace) examples add the class directly to status text such as “Thinking…” or “Running tests.” Remove the class when the work finishes.
