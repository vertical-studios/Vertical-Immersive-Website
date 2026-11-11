# Vertical Immersive website

Astro static site + TinaCMS editor, deployed on Vercel. Content lives in `/content` as JSON. Every edit, by a person or by AI, is a Git commit, so anything can be rolled back.

## Go live in 4 steps (about 30 minutes)

1. **GitHub.** Create a private repo (e.g. `vertical-life/vertical-immersive-site`) and push this folder:
   `git remote add origin <repo-url> && git push -u origin main`
2. **Vercel.** New Project > Import the repo. Framework is detected as Astro; build command is `npm run build`. You get a `*.vercel.app` preview URL. Vertical is an organization, so this belongs on a **Pro** team, not Hobby.
3. **TinaCMS (the apprentice editor).** The Tina Cloud project is created (its public client ID is in `tina/config.ts`). In app.tina.io > the project > Tokens, copy the read-only token, add it as `TINA_TOKEN` in Vercel > Settings > Environment Variables, and redeploy. The editor appears at `/admin`. Invite apprentices from Tina Cloud. Saves are commits by Tina's GitHub app, so Vercel only deploys them if the repo is public or the project is on a Pro team (Hobby blocks other authors on private organization repos).
4. **Domain.** In Vercel, add `verticalimmersive.life`, then update DNS at the registrar. Do this only after the remaining pages are migrated (see below).

## Before switching the domain

- [ ] Migrate the remaining ~25 pages (values, beacon, staff, housing, blog, etc.). Each one is just a JSON file in `content/pages/` built from existing blocks.
- [ ] Move images off Squarespace's CDN into `public/uploads/` (they die when Squarespace is cancelled). Swap the URLs in content.
- [ ] Point each HighLevel form/calendar's redirect at `/thank-you` so GA4 can count conversions.
- [ ] Re-submit the sitemap in Google Search Console after launch.

## Daily editing (apprentices)

Go to `/admin` and open a page. The live page appears next to the editor: click any headline, paragraph, image, button or card on it and the matching field opens in the sidebar. Changes show on the page as you type. Add, reorder or remove sections from the approved list in the sidebar. Save commits the change, and the site redeploys in about a minute.

## Running locally

```
npm install
npm run dev        # site + editor at localhost:4321/admin (local mode saves to your files)
npm run build      # full static build (runs inside `tinacms build`)
```

Pages load their sections through Tina's client, so Astro always runs inside `tinacms`: use `npm run dev`, not `astro dev` on its own.

## Adding a new section type

1. Add a template in `tina/config.ts`
2. Add a component in `src/components/blocks/`
3. Register it in `src/components/BlockRenderer.astro`
4. Mark its editable elements with `data-tina-field={tf(Astro.props, "fieldName")}` (and `tf(item, "field")` for list items) so editors can click them. If the field uses `nameOverride`, pass the schema name, not the file key.

## How click-to-edit works

- `src/lib/tina.ts` loads pages and posts through Tina's client and converts the result back to the file shape the components expect.
- `src/lib/islands.ts` lists the editable regions (page sections, blog articles). Each page wraps them in `<TinaIsland>`.
- `src/pages/tina-island/[name].ts` is the only on-demand route. It re-renders a region while someone types, and runs as one small Vercel function. Every other page is static HTML.

## Analytics

The existing GTM container (`GTM-WZ9MGJW9`, which fires GA4) is wired in `src/layouts/Base.astro` and only loads on the real domain, so previews never pollute reporting.
