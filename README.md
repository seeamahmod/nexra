# Nexra — AI agents for operations teams

Marketing site for **Nexra**, built from the Figma design with React 19, TypeScript, Tailwind CSS v4 and Vite.

## Highlights

- **Pixel-faithful landing page** — hero, logo marquee, features, approvals, analytics, benefits, results (count-up), hub-and-spoke console (draw-on-scroll), before/after, testimonial carousel, pricing, FAQ, CTA and footer.
- **Motion** — Lenis smooth scrolling, scroll-linked parallax driven by the Figma `[parallax n]` annotations, scroll reveals, count-ups and growing charts. Everything respects `prefers-reduced-motion`.
- **Connected pages** — Agents, Builder, Integrations, Changelog, Why Nexra, Pricing (with plan comparison), Customers, About, Careers, Press, Docs, Templates, Blog + articles, Status, Security, Privacy / Terms / DPA, Book a demo, Contact, Sign up, Log in and 404.
- **Responsive** — 1320px container at every desktop breakpoint (1366 / 1440 / 1600 / 1920 / 2560), plus tablet and mobile layouts.
- **Icons** — every icon is a Nucleo icon (`src/components/icons`).

## Security

- Strict Content-Security-Policy, HSTS, `X-Frame-Options: DENY`, `nosniff`, Referrer-Policy, Permissions-Policy, COOP/CORP (see `vercel.json`).
- No inline scripts, no `dangerouslySetInnerHTML`, no third-party scripts or fonts — everything is self-hosted.
- All form input is normalised, length-limited and validated (`src/lib/security.ts`); forms use honeypots and client-side throttling.
- Personal data is never placed in URLs (email capture hands off via router state); router state and URL params are treated as untrusted.
- External links use `rel="noopener noreferrer"`; login errors are generic to avoid account enumeration.
- Forms do not send data anywhere yet — wire them to your backend and **repeat validation and rate limiting server-side**.

## Develop

```bash
npm install
npm run dev        # http://localhost:5182
npm run build      # type-check + production build
npm run audit:prod # audit runtime dependencies
```

## License

[MIT](LICENSE) © 2026 Seeam Ahmod
