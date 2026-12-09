<img width="1536" height="1024" alt="ChatGPT Image Aug 15, 2025, 10_10_22 AM" src="https://github.com/user-attachments/assets/a530dfa5-28dc-4f6f-832e-11d21a90d063" />

# Basecoat MCP Server

[![npm version](https://img.shields.io/npm/v/basecoat-ui-mcp.svg)](https://www.npmjs.com/package/basecoat-ui-mcp)
[![npm downloads](https://img.shields.io/npm/dm/basecoat-ui-mcp.svg)](https://www.npmjs.com/package/basecoat-ui-mcp)
[![Basecoat](https://img.shields.io/badge/basecoat-1.4.5-black.svg)](https://basecoatui.com/)
[![MCP Registry](https://img.shields.io/badge/MCP_Registry-io.github.Sorbh%2Fbasecoat--ui--mcp-blue.svg)](https://registry.modelcontextprotocol.io/v0/servers?search=io.github.Sorbh/basecoat-ui-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Give your AI assistant the full [Basecoat UI](https://basecoatui.com/) component library (the shadcn/ui look in plain HTML + Tailwind, no React), so it writes correct Basecoat markup instead of guessing class names.

**Kept in sync with Basecoat releases.** Components and docs are mirrored from the official Basecoat docs with `npm run sync`, so this MCP tracks each release (currently 1.4.5).

[![Install in Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=basecoat-ui&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsImJhc2Vjb2F0LXVpLW1jcCJdfQ==)
[![Install in VS Code](https://img.shields.io/badge/VS_Code-Install_Server-0098FF?style=flat-square&logo=visualstudiocode&logoColor=white)](https://insiders.vscode.dev/redirect/mcp/install?name=basecoat-ui&config=%7B%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22basecoat-ui-mcp%22%5D%7D)

![Demo: asking Claude for a Basecoat login page](assets/demo.gif)

## Story

While building my hobby project — turning old devices into a [Digital Photo Frame](https://github.com/Sorbh/digital-photo-frame) — I struggled with UI components. I wanted to use [Basecoat CSS](https://basecoatui.com/), the HTML port of [ShadCN UI](https://ui.shadcn.com/), but there was no MCP server to easily pull components and docs into AI-assisted coding.

So I built one.  
This is my first MCP server, and it’s here to make working with Basecoat (and ShadCN-style components) effortless for everyone. Feedback and contributions are welcome!

---

A Model Context Protocol (MCP) server that provides programmatic access to [Basecoat CSS](https://basecoatui.com/) components and their usage documentation. This server allows AI assistants to help developers build HTML interfaces using the Basecoat CSS framework.

## Features

- **Basecoat 1.4.5**: All markup follows the current 1.x API (`class="btn" data-variant="outline"`, `.field`, method-based JS).
- **67 components, 470+ snippets**: every component and example from the official docs, including Calendar, Date Picker, Menubar, Navigation Menu, Context Menu, Hover Card, Resizable, Sheet, Carousel, Code Block, Input OTP, Toggle Group, and chat UI pieces (Message, Bubble, Attachment, Trace, Message Scroller).
- **Full documentation**: the official page for each component, utility and guide (HTML structure, JavaScript API, events, examples), plus Installation, Customization and Jinja/Nunjucks Templates.
- **Setup Scripts**: CDN links for any style pack (Vega, Nova, Maia, Lyra, Mira, Luma, Sera, Rhea), optional Date Picker, Chart and Typeset add-ons, and the theme script.
- **Search & Discovery**: Find components by name, category or description. Old snippet names from earlier versions still resolve.
- **Accessibility Ready**: All components include ARIA attributes and semantic HTML.

## Quick Start

No install needed: every client runs the server with `npx`.

### Claude Code

```bash
claude mcp add basecoat-ui -- npx -y basecoat-ui-mcp
```

### Claude Desktop

Add to `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "basecoat-ui": {
      "command": "npx",
      "args": ["-y", "basecoat-ui-mcp"]
    }
  }
}
```

### Cursor

Click **Install in Cursor** above, or add to `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "basecoat-ui": {
      "command": "npx",
      "args": ["-y", "basecoat-ui-mcp"]
    }
  }
}
```

### VS Code (GitHub Copilot)

Click **Install in VS Code** above, or add to `.vscode/mcp.json`:

```json
{
  "servers": {
    "basecoat-ui": {
      "command": "npx",
      "args": ["-y", "basecoat-ui-mcp"]
    }
  }
}
```

### Windsurf

Add to `~/.codeium/windsurf/mcp_config.json`:

```json
{
  "mcpServers": {
    "basecoat-ui": {
      "command": "npx",
      "args": ["-y", "basecoat-ui-mcp"]
    }
  }
}
```

### Codex CLI

Add to `~/.codex/config.toml`:

```toml
[mcp_servers.basecoat-ui]
command = "npx"
args = ["-y", "basecoat-ui-mcp"]
```

### Other MCP clients

Run `npx -y basecoat-ui-mcp` as a stdio server.

### Try it

Ask your assistant something like:

> Build a sign-up page with Basecoat: a card with GitHub/Google buttons, email and password fields, and a dark mode toggle.

It will call `get_setup`, pull the matching components and usage docs, and return HTML that uses the real Basecoat 1.x API.

## Local Development

```bash
git clone https://github.com/Sorbh/basecoat-ui-mcp.git
cd basecoat-ui-mcp
npm install
```

Point your client at the local copy:

```json
{
  "mcpServers": {
    "basecoat-ui": {
      "command": "node",
      "args": ["/path/to/basecoat-ui-mcp/server.js"]
    }
  }
}
```

## Available Tools

| Tool | Description | Parameters |
|------|-------------|------------|
| `get_component` | Get the HTML for a component or one of its examples | `name`: Snippet name (e.g., "button-outline", "date-picker-range-picker", "sidebar"). Prefix with a category to disambiguate (e.g., "navigation/pagination") |
| `list_components` | List components by category with descriptions and example names | None |
| `get_usage` | Get the full docs page for a component, utility or guide | `component`: e.g., "button", "navigation-menu", "scroll-fade", "installation", "customization", "templates". Example names fall back to their component ("button-outline" → "button") |
| `get_setup` | Get Basecoat CDN setup code | `style` (optional): vega (default), nova, maia, lyra, mira, luma, sera, rhea. `extras` (optional): any of "date-picker", "chart", "typeset" |
| `get_theme_script` | Get theme switcher script for dark/light mode | None |
| `search_components` | Search components by name, category or description | `query`: Search term (e.g., "menu", "date", "chat") |
| `get_category` | Get all components in a category | `category`: combine, conversation, feedback, forms, interactive, layout, navigation, utils |

## Component Categories

| Category | Components |
|----------|------------|
| **forms** | Button, Button Group, Calendar, Checkbox, Combobox, Date Picker, Field, Input, Input Group, Input OTP, Label, Native Select, Questionnaire, Radio Group, Select, Slider, Switch, Textarea, Toggle, Toggle Group |
| **layout** | Aspect Ratio, Avatar, Card, Carousel, Chart, Code Block, Data Table, Direction (RTL), Item, Kbd, Resizable, Scroll Area, Separator, Skeleton, Table, Typography (Typeset) |
| **feedback** | Alert, Alert Dialog, Badge, Dialog, Empty, Marker, Progress, Spinner, Toast |
| **interactive** | Collapsible, Command, Context Menu, Drawer, Dropdown Menu, Hover Card, Popover, Sheet, Theme Switcher, Tooltip |
| **navigation** | Accordion, Breadcrumb, Menubar, Navigation Menu, Pagination, Sidebar, Tabs |
| **conversation** | Attachment, Bubble, Message, Message Scroller, Trace |
| **utils** | Scroll Fade, Scrollbar, Shimmer, Transition Details |
| **combine** | Composed examples: chat, login, settings, interactive pagination |

Calendar and Date Picker need Flatpickr and `date-picker.js`, and Chart needs Chart.js. Neither is in `all.min.js`; `get_setup` adds them with `extras`.

## What changed in 2.1 (Basecoat 1.0.2 → 1.4.5)

- Snippets and docs are now generated from the official Basecoat docs, so they match upstream exactly. Example names follow the upstream example titles (`button-size`, `tooltip-sides`, `dropdown-menu-checkboxes`). Names from 2.0 such as `button-primary` or `dropdown` still work and return the closest new example.
- Basecoat breaking changes reflected in the markup: `scrollbar-sm` is now `scrollbar scrollbar-thin`; each Navigation Menu dropdown's `<div data-popover>` sits inside its trigger's `<li>`; field choice cards are a `<label>` with a direct `.field` child; Sheet and Drawer use a `<div>` surface; Toast text is escaped unless you pass `html: true`; icon-only buttons with `data-tooltip` need an `aria-label`.
- `get_setup` loads Basecoat before the Tailwind Play CDN and maps Basecoat's theme tokens so utilities like `bg-primary` work.

## Upgrading from 1.x of this MCP

Version 2.0.0 of this MCP moved to Basecoat 1.0, which has breaking changes from Basecoat 0.3.x:

- Variant classes became data attributes: `btn-outline` → `class="btn" data-variant="outline"`, `btn-sm-icon` → `data-size="icon-sm"`.
- The `.form` wrapper was removed; wrap each label and control in `<div class="field">`.
- Document events (`basecoat:toast`, `basecoat:sidebar`, `basecoat:theme`) were replaced by methods: `toaster.toast()`, `sidebar.toggle()`, `window.basecoat.theme.toggle()`.
- `dialog-alert` was renamed to `alert-dialog`.

If your project still has 0.x markup, load Basecoat's compatibility stylesheet after Basecoat while you migrate (`@import "basecoat-css/compat";`). See `style-guide.md` for the full migration guide.

## Directory Structure

```
basecoat-mcp/
├── components/           # HTML snippets, one per component and example
│   ├── combine/         # Hand-written page examples (not generated)
│   └── <category>/      # Generated from the Basecoat docs
├── usage/               # Official docs page per component, utility and guide
├── catalog.json         # Component names, categories and descriptions
├── LICENSE-basecoat.md  # Basecoat's MIT license for the mirrored content
├── scripts/
│   ├── setup.html       # CDN setup template
│   ├── theme-script.html
│   └── sync-upstream.mjs  # Regenerates components/, usage/ and catalog.json
├── style-guide.md       # Basecoat style and migration guide
├── server.js            # MCP server implementation
├── package.json
└── README.md
```

### Syncing a new Basecoat release

```bash
npm run sync
```

This downloads every page listed in `https://basecoatui.com/llms.txt` into a staging folder, then replaces `usage/`, every `components/` folder except `combine/`, `catalog.json` and `LICENSE-basecoat.md`, and updates `basecoatVersion`. Nothing is replaced unless every download succeeds. If Basecoat adds a page the script doesn't know, it stops and asks you to add it to a category in `scripts/sync-upstream.mjs`; if a page disappears, it stops unless you pass `-- --allow-removals`. The sync prints any snippet that lost more than half its size; check those first. Review the diff, check `components/combine/` against the changelog by hand, then bump the package version.

Component markup and docs are copied from [Basecoat](https://github.com/hunvreus/basecoat) under the MIT License; see `LICENSE-basecoat.md`.

## About Basecoat CSS

Basecoat CSS is a comprehensive CSS framework that provides:
- Accessible, semantic components
- Dark/light theme support  
- Tailwind CSS integration
- JavaScript-enhanced interactions
- Mobile-responsive design

Learn more at [basecoatui.com](https://basecoatui.com)

## License

MIT License - see LICENSE file for details.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes following our coding standards
4. Test your changes thoroughly
5. Commit with clear messages: `git commit -m 'Add amazing feature'`
6. Push to your branch: `git push origin feature/amazing-feature`
7. Open a Pull Request

## Support

- **Issues**: [GitHub Issues](https://github.com/sorbh/basecoat-ui-mcp/issues)


---

<p align="center">
Built with ❤️ by Claude Code - Monitored & Prompted by Saurabh K. Sharma
</p>
