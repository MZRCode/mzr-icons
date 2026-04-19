<p align="center">
  <img align="center" width="280" src="./.github/text-logo.svg#gh-dark-mode-only" alt="MZR Icons" />
</p>
<p align="center">
  <img align="center" width="280" src="./.github/text-logo-light.svg#gh-light-mode-only" alt="MZR Icons" />
</p>

<h3 align="center">Dynamic SVG tools to level up your GitHub profile, portfolio, or resume</h3>

<p align="center">
  <a href="https://icons.mzrdev.com/docs/quickstart">Quickstart</a>
  ·
  <a href="https://icons.mzrdev.com/docs/features">Features</a>
  ·
  <a href="https://icons.mzrdev.com/docs/supported-icons">Supported Icons</a>
  ·
  <a href="https://icons.mzrdev.com/docs/api-reference/introduction">API Reference</a>
</p>

<hr>

MZR Icons is a free SVG-based toolkit for building richer GitHub profile sections. It includes trophies, streak cards, typing animations, contribution snakes, icon badges, and a large icon library served directly from `https://icon.mzrdev.com`

All components are delivered as image URLs, so you can paste them directly into a GitHub README, portfolio site, or markdown-based resume without installing anything.

## Contents
- [Features](#features)
- [Quick Start](#quick-start)
- [Examples](#examples)
- [Logo Icons](#logo-icons)
- [Available Endpoints](#available-endpoints)
- [Supported Icons](#supported-icons)
- [Documentation](#documentation)
- [Support](#support)

## Features
- Dynamic GitHub trophies with theme and layout controls
- GitHub streak cards with multiple themes and accent colors
- Typing SVGs with custom fonts, gradients, colors, and rotating text
- Contribution snakes with palette, speed, score, and bar controls
- Icon badges and raw logo endpoints for tech stack sections
- **400+** supported icons with light and dark variants where available
- Stateless image endpoints with no auth and no setup for basic usage
- Edge-friendly SVG delivery with caching for fast embeds

## Quick Start
Paste any endpoint directly into markdown:

```md
![MZR Trophy](https://icon.mzrdev.com/trophy?username=MZRCode)
```

Or wrap it in a link:

```md
[![MZR Trophy](https://icon.mzrdev.com/trophy?username=MZRCode)](https://github.com/MZRCode/mzr-icons)
```

## Examples
### Trophy Cabinet
```md
![Trophies](https://icon.mzrdev.com/trophy?username=MZRCode&theme=dark)
```

![Trophies](https://icon.mzrdev.com/trophy?username=MZRCode&theme=dark)

### Contribution Streaks
```md
![Stats](https://icon.mzrdev.com/stats?username=MZRCode)
```

![Stats](https://icon.mzrdev.com/stats?username=MZRCode)

### Typing Effect
```md
![Typing](https://icon.mzrdev.com/typing?text=I+build%20:APIs;SVG+widgets;GitHub+profiles&font=Fira+Code&height=80)
```

![Typing](https://icon.mzrdev.com/typing?text=I+build%20:APIs;SVG+widgets;GitHub+profiles&font=Fira+Code&height=80)

### Contribution Snake
```md
![Snake](https://icon.mzrdev.com/snk?username=MZRCode&palette=github-dark&color_bar_by_eaten=true&show_score=true&speed=1)
```

![Snake](https://icon.mzrdev.com/snk?username=MZRCode&palette=github-dark&color_bar_by_eaten=true&show_score=true&speed=1)

### Icon Badge
```md
![Badge](https://icon.mzrdev.com/badge?icon=TypeScript)
```

![Badge](https://icon.mzrdev.com/badge?icon=TypeScript)

## Logo Icons
Use the `/icons/` path to fetch a raw logo SVG:

```md
![React Dark](https://icon.mzrdev.com/icons/React-Dark)
```

![React Dark](https://icon.mzrdev.com/icons/React-Dark)

Some icons support explicit light and dark variants:

```md
![React Light](https://icon.mzrdev.com/icons/React-Light)
![React Dark](https://icon.mzrdev.com/icons/React-Dark)
```

You can also generate a compact icon badge:

```md
![Vercel Badge](https://icon.mzrdev.com/badge?icon=Vercel&style=icon&color=000000)
```

![Vercel Badge](https://icon.mzrdev.com/badge?icon=Vercel&style=icon&color=000000)

## Available Endpoints
| Endpoint | Purpose |
| :-- | :-- |
| `/trophy` | Render a GitHub trophy cabinet |
| `/stats` | Render GitHub streak and stats cards |
| `/snk` | Render an animated contribution snake |
| `/typing` | Render a typing animation SVG |
| `/badge` | Render icon and label badges |
| `/icon` | Render icon-based profile widgets |
| `/social` | Render social stat badges |
| `/icons/:name` | Serve raw icon SVGs |

Base URL:

```text
https://icon.mzrdev.com/
```

## Supported Icons
The icon list is large and changes over time, so it is maintained in the docs instead of this README.

- Browse the directory: [icons.mzrdev.com/docs/supported-icons](https://icons.mzrdev.com/docs/supported-icons)
- Search and preview icons in the docs UI
- Use raw icon URLs like `https://icon.mzrdev.com/icons/Python-Dark`

## Documentation
- [Introduction](https://icons.mzrdev.com/docs/introduction)
- [Quickstart](https://icons.mzrdev.com/docs/quickstart)
- [Features](https://icons.mzrdev.com/docs/features)
- [Trophies](https://icons.mzrdev.com/docs/components/trophies)
- [Streaks](https://icons.mzrdev.com/docs/components/streaks)
- [Logo Icons](https://icons.mzrdev.com/docs/components/logo-icons)
- [Snakes](https://icons.mzrdev.com/docs/components/snakes)
- [Typing](https://icons.mzrdev.com/docs/components/typing)
- [Badges](https://icons.mzrdev.com/docs/components/badges)
- [API Reference](https://icons.mzrdev.com/docs/api-reference/introduction)

## Support
If you want a new icon or spot a bug:

- Open an issue on GitHub
- Join the Discord server
- [![Discord Server](https://api.weblutions.com/discord/invite/ktVdQYrtXF)](https://discord.gg/ktVdQYrtXF)

For icon additions, consistency matters more than speed. Please open an issue with the requested brand or technology instead of submitting logo files directly.
