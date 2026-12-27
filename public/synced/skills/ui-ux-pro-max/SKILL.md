---
name: ui-ux-pro-max
description: UI/UX design intelligence database with 84 styles, 192 color palettes, 74 font pairings, 192 product types, 98 UX guidelines, 104 icon entries, 16 GSAP motion presets, and 25 chart types across 22 stacks. Use when designing UI, choosing color schemes, font pairings, layout structure, or UX polish.
---

# UI/UX Pro Max - Design Intelligence

Searchable local database of UI/UX design rules with priority-based recommendations.

## CLI Usage

Run search commands directly:

```bash
cmd /c python .agents/skills/ui-ux-pro-max/src/ui-ux-pro-max/scripts/search.py "<query>" --domain <domain>
```

### Design System Generation
```bash
cmd /c python .agents/skills/ui-ux-pro-max/src/ui-ux-pro-max/scripts/search.py "<product_type> <industry> <keywords>" --design-system -p "Project Name"
```

### Supported Domains
- `product` - Product type rules & patterns
- `style` - UI visual styles (minimalism, glassmorphism, brutalism)
- `typography` - Font pairings
- `color` - Curated color palettes
- `landing` - Landing page structural sections
- `chart` - Data visualization recommendations
- `ux` - UX best practices & anti-patterns
- `icons` - Icon suggestions & import paths
- `react` - React/Next.js performance
- `web` - Responsive & app guidelines
- `google-fonts` - Google Fonts lookup
- `gsap` - GSAP animation presets

### Stack Specific Guidelines
```bash
cmd /c python .agents/skills/ui-ux-pro-max/src/ui-ux-pro-max/scripts/search.py "<keyword>" --stack <stack>
```
Available stacks: `html-tailwind`, `react`, `nextjs`, `vue`, `nuxtjs`, `svelte`, `astro`, `laravel`, `swiftui`, `flutter`, `react-native`, `jetpack-compose`, `shadcn`.
