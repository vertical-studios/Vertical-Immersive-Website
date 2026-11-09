# Vertical Immersive website

Astro static site + TinaCMS editor, deployed on Vercel. Content lives in `/content` as JSON. Every edit, by a person or by AI, is a Git commit, so anything can be rolled back.

## Go live in 4 steps (about 30 minutes)

1. **GitHub.** Create a private repo (e.g. `vertical-life/vertical-immersive-site`) and push this folder:
   `git remote add origin <repo-url> && git push -u origin main`
2. **Vercel.** New Project > Import the repo. Framework is detected as Astro; build command is `npm run build`. You get a `*.vercel.app` preview URL. Vertical is an organization, so this belongs on a **Pro** team, not Hobby.
3. **TinaCMS (the apprentice editor).** Sign up at app.tina.io, create a project pointed at the repo, then add `TINA_CLIENT_ID` and `TINA_TOKEN` in Vercel > Settings > Environment Variables and redeploy. The editor appears at `/admin`. Invite apprentices from Tina Cloud.
4. **Domain.** In Vercel, add `verticalimmersive.life`, then update DNS at the registrar. Do this only after the remaining pages are migrated (see below).

## Before switching the domain

- [ ] Migrate the remaining ~25 pages (values, beacon, staff, housing, blog, etc.). Each one is just a JSON file in `content/pages/` built from existing blocks.
- [ ] Move images off Squarespace's CDN into `public/uploads/` (they die when Squarespace is cancelled). Swap the URLs in content.
- [ ] Point each HighLevel form/calendar's redirect at `/thank-you` so GA4 can count conversions.
- [ ] Re-submit the sitemap in Google Search Console after launch.

## Daily editing (apprentices)

Go to `/admin`, pick a page, edit text and images inside the sections, or add a section from the approved list. Save publishes in about a minute.

## Running locally

```
npm install
npm run dev        # site + editor at localhost:4321/admin
npm run dev:site   # site only
```

## Adding a new section type

1. Add a template in `tina/config.ts`
2. Add a component in `src/components/blocks/`
3. Register it in `src/components/BlockRenderer.astro`

## Analytics

The existing GTM container (`GTM-WZ9MGJW9`, which fires GA4) is wired in `src/layouts/Base.astro` and only loads on the real domain, so previews never pollute reporting.
