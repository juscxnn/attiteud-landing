# Attiteud

**A small thing that makes a big difference.**

Attiteud is an independent technology company.

The site is one fixed light-blue screen: a small teardrop-spoked asterisk and serif `A.` mark, the company name, the slogan, and a single email link. Four hand-drawn cloud shapes drift across the background at different depths and speeds, leaving a calm clearing behind the name. A faint paper grain sits over the whole page. Clicking a cloud pops it into a scatter of smaller clouds; it fades back in later. The landing is visible immediately; there is no entrance animation, scrolling, or navigation. The page is plain HTML and CSS with a small vanilla script, built with Vite.

## Stack

- Vite
- One self-hosted typeface: Newsreader
- Plain HTML, CSS, and vanilla JavaScript

Newsreader is licensed under the SIL Open Font License. The license is included at `public/fonts/NEWSREADER-OFL.txt`.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

`npm run build` builds the page into `dist/`.

Check at 1440×900, 1024×768, 768×1024, 390×844, 375×667, 320×568, and 844×390. Confirm the page never scrolls, the logo, name, slogan, and email all fit immediately, the clouds and favicon load, the email is the only link, clicking a cloud pops it into smaller clouds, and reduced motion stops the clouds and disables popping.

## Structure

```text
index.html        The title page
main.js           The cloud-pop interaction
styles.css        Sky palette, hand-drawn clouds, typography and responsive fit
public/
  favicon.png     The asterisk mark, transparent
  fonts/          Newsreader roman, italic and license
  robots.txt
  sitemap.xml
vercel.json       Redirects and security headers
```

## Deployment

Production is hosted on Vercel as the `attiteud-landing` project and served at `https://attiteud.com`. Pushes to `main` deploy automatically through the Vercel Git integration.

For a manual deployment from the repository root:

```bash
vercel --prod
```
