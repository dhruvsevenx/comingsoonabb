# Ask Big Bonus — Coming Soon

A minimal single-page "coming soon" landing site for **Ask Big Bonus**,
owned by SevenX Media. Built with plain HTML, CSS and vanilla JS — no
build step, no dependencies.

## Features

- Minimal dark theme with a warm gold glow
- Email waitlist form with client-side validation
- Fully responsive
- Inline SVG favicon (no external image assets)

## Getting started

Just open `index.html` in a browser, or serve the folder locally:

```bash
npx serve .
```

## Configuration

- **Waitlist submissions** — the form currently only validates client-side.
  Wire the `submit` handler in [`script.js`](script.js) up to your email
  provider (Mailchimp, ConvertKit, a serverless function, etc.) to actually
  collect addresses.
- **Brand colors** — CSS custom properties are defined at the top of
  [`style.css`](style.css) under `:root`.

## Project structure

```
.
├── index.html      # markup
├── style.css       # styling
├── script.js       # form logic
└── favicon.svg     # browser tab icon
```

## Deploying

This is a static site — deploy it as-is to Netlify, Vercel, GitHub Pages,
Cloudflare Pages, or any static host.

## License

&copy; SevenX Media. All rights reserved.
