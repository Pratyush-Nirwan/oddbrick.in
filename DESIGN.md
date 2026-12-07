# Design System — Oddbrick

Inherits and elevates the architectural design language of `oddbrick-tickets-website`.

## Tokens
- **Ground & Surfaces (Light)**: `--ob-bg: #f6f5f2`, `--ob-surface: #ffffff`, `--ob-surface-muted: #eceae4`, `--ob-border: #d8d6d0`, `--ob-border-strong: #bdbab1`
- **Ground & Surfaces (Dark `[data-theme="dark"]`)**: `--ob-bg: #0d1014`, `--ob-surface: #13181e`, `--ob-surface-muted: #1a2129`, `--ob-border: #222a35`, `--ob-border-strong: #323e4e`
- **Ink**: `--ob-ink: #141619` / `#ebf0f5`, `--ob-ink-secondary: #434b56` / `#a6b2c0`, `--ob-ink-muted: #5c6673` / `#8a97a8`
- **Tickets Accent (Terracotta)**: `--ob-accent: #c84317` / `#f05a28`, `--ob-accent-hover: #af3810` / `#ff6e3d`, `--ob-accent-soft: #fcece6` / `#2d1a14`
- **HRMS / People Accent (Deep Teal)**: `--ob-accent-people: #0f766e` / `#14b8a6`, `--ob-accent-people-hover: #115e59` / `#2dd4bf`, `--ob-accent-people-soft: #e6f4f1` / `#0f2a28`
- **Spec Rail**: `--ob-rail-bg: #141920`, `--ob-rail-ink: #eaeef3`

## Typography
- **Display**: `Archivo` (600, 700), tight tracking (`-0.025em` to `-0.032em`)
- **Body**: `IBM Plex Sans` (400, 500, 600), `68ch` measure
- **Technical / Tabular**: `IBM Plex Mono` (400, 500), `tabular-nums`

## Signature Component (`OddbrickWall`)
Running-bond staggered masonry wall (`4` courses) with `Tickets by Oddbrick` and `HRMS by Oddbrick` anchored as the two active kiln-fired bottom-left bricks, paired with a live dark-rail spec inspector.
