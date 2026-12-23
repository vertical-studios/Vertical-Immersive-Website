# CLAUDE.md: Vertical Immersive website

## The company

Vertical Immersive is a two-year, Christ-centered immersive program in Carmel, Indiana, for driven young adults with a real faith who want to lead and build now. Students do real client work from their first semester, are coached by working professionals, and grow in their faith in the same path. It is positioned as a serious two-year path in its own right, not as a "college alternative".

- **Mission (word for word):** "To immerse students in a Kingdom mindset, cultivating and inspiring future leaders toward purposeful living."
- **Tagline:** Prepare for Immeasurably More (Ephesians 3:20).
- **How it works:** Year one ("Climbers") takes immersive classes Tuesday through Friday with client projects. Year two ("Scalers") works to secure a 32-hour-a-week paid apprenticeship, with classes on Fridays. Four areas of development run through everything: faith and life skills, workforce skills, business application, leadership competencies. Graduates earn the Foundations Certificate.
- **Cost:** tuition $12,000 a year ($24,000 for both years before earnings and aid); student earnings bring the average net cost near $4,500 a year. Optional student housing. Current numbers live in `content/pages/tuition.json`.
- **Proof points used on the site:** 11:1 student to facilitator ratio, 99% of students graduate debt free.
- **Audiences:** students (direct, coaching tone) and parents (warm, story-led, backed by evidence). Also high school and homeschool programs, employers (Talent Pipeline), donors (Champions), and events like Makers Market.
- **Signature phrases:** Direction before debt. Formation over information. Real-world experience. Work as worship. Kingdom mindset. Go beyond a degree.
- **Calls to action:** Schedule a Tour (header button), Book a Call, Apply Now, Become a Champion.

**Read `docs/BRAND.md` before writing copy.** It has the full voice, positioning and messaging guide.

## Design and visual parameters

| Token | Hex | Role |
| --- | --- | --- |
| `--black` | #000000 | Text, header, footer, dark sections |
| `--white` | #FFFFFF | Default background |
| `--green` | #8AC34A | Immersive Bright Green, the lead color: buttons (black text), slabs and question bands (black text), rules, accents on dark |
| `--green-medium` | #549C52 | Immersive Medium Green: depth only, and never in the same section as Bright Green. Not used by any component today |
| `--yellow` | #FCC602 | Bold Yellow: the Vertical Life anchor (logo, the closing mountain, the Climber badge, life-skills days). A highlight, never a full-width band |
| `--yellow-light` | #F4D75F | Light Yellow: big numbers on black |

- Only these six colors. No purple or red (those belong to Wealth and Studios). Flat fills, no gradients or drop shadows.
- Never yellow on white or white on yellow. Avoid green text on white at small sizes.
- White is the default surface; dark sections use `.on-dark` (bright green accents, yellow focus ring). Buttons are Bright Green with black text and hover to black, or to white on dark. Never set green text on white: green there is a block or a rule.
- Headings render in sentence case, exactly as typed. Corners are square everywhere, cards included (this replaces the 3px card radius the family section mentions).
- The home headline uses `--fs-display` (up to 160px, set in `global.css`). It is the one exception to the shared type scale; every other headline uses `--fs-h1`.
- Hero layouts (`layout` field): `cutout` (home only: outlined cutouts on white), `split` (text beside a photo), `photo` (wide photo with the headline panel below), `mountain` (faded white mountain on black). Photos stay in natural color with no dark overlay, and type never covers a face. Use `focus` to choose the crop.
- The mountain (`src/components/Mountain.astro`) always stands on a section's bottom edge: Bold Yellow on black in the closing banner, white at 14% behind hero text.
- No boxed cards. Use open columns under a green rule, the green slab with rows (`tone: "sand"`), or numbered question bands (`layout: "questions"`). Numbered steps put step one in a Bright Green block and write each item as "Title. Detail."; add `badges` (Visitor, Applicant, Climber) to hang them as name badges; the first testimonial is the large one.
- Logo: white wordmark with Bold Yellow mark, horizontal, on the black header.
- Fonts: Bebas Neue Pro from Adobe Fonts kit `sfx1sww` (licensed for verticalimmersive.life, *.vercel.app and localhost), Roboto from Google Fonts.

## Working notes

- Analytics: GTM `GTM-WZ9MGJW9` (fires GA4), loaded only on the real domain.
- The repo is private and the Vercel team is on Hobby, which blocks other authors' commits on private organization repos, so git-triggered deploys can show as BLOCKED. After pushing, check the newest production deployment with `list_deployments`. If it is BLOCKED, deploy through the Vercel API and confirm READY with `get_deployment`:

```
create_deployment  teamId: team_hs2NGrWc0QWi3I4tEimbHPQz
  requestBody: { name: "vertical-immersive-website", project: "prj_wiK25S4zjP7nLnSug1yTPnzgpnd7", target: "production",
                 gitSource: { type: "github", org: "vertical-studios", repo: "Vertical-Immersive-Website", ref: "main", sha: "<commit>" } }
```

<!-- VERTICAL FAMILY START: everything from here to VERTICAL FAMILY END is identical in all four site repos. Change it in one, copy it to the other three. -->

## The Vertical family

Vertical Life is a Kingdom-minded organization that builds and runs companies so people can live faith, purpose and work as one, Monday through Sunday. Its home is the Atrium, a coworking building near Carmel, Indiana. Three companies sit under it, each with its own site:

| Site | What it is | Repo (GitHub org `vertical-studios`) | Live build | Future domain |
| --- | --- | --- | --- | --- |
| Vertical Life | Parent organization and the Atrium coworking space | Vertical-Life-Website | vertical-life-website.vercel.app | thevertical.life |
| Vertical Immersive | Two-year, Christ-centered immersive program for young adults | Vertical-Immersive-Website (private) | vertical-immersive-website.vercel.app | verticalimmersive.life |
| Vertical Wealth | Fiduciary, fee-based financial planning | Vertical-Wealth-Website | vertical-wealth-website.vercel.app | www.verticalwealth.life |
| Vertical Studios | Full-service marketing team, senior-led and apprentice-powered | Vertical-Studios-Website | vertical-studios-website.vercel.app | www.verticalstudios.life |

The companies feed each other: Studios' apprentices are Immersive students, Studios runs marketing for the whole family, and everyone works out of the Atrium. The domains still serve the old Squarespace sites until each site's images are moved off Squarespace.

**Shared across all four**
- Name: the parent is "Vertical Life", never "The Vertical Life".
- Leadership: Brian Wheeler, Chief Vision Officer. Susan Rozzi, Chief Executive Officer. Kaitlyn Smith, Chief Operating Officer.
- The five Vertical values: Intention, Service, Innovation, Transformation, Achievement.
- The family verse is Ephesians 3:20, "immeasurably more than all we ask or imagine". Taglines riff on it.
- Voice: human, warm, direct and confident. Faith is stated plainly, never as decoration. No hype, filler or generic marketing language, and no em dashes or en dashes anywhere. Every page ends with a clear next step.
- Labels (nav, dropdowns, footer links and headings, buttons, card links, hero eyebrows) are Title Case ("Book a Call", "How We Work", "Talk with Us"): a, an, the, and, or, for, of, to, with and from stay lowercase unless first. Headlines and body copy are sentence case.

## Shared design system

Every site uses the same layout, type and components. Only colors, textures and names change per site (see the site section above).

- **Type:** Bebas Neue Pro for headings, labels, buttons and nav (weight 600, -0.02em tracking, line height 0.95, mixed case, headlines up to about six words). Roboto for body text at 18px with 1.6 line height. Each site loads Bebas from its own Adobe Fonts kit.
- **Type scale** (`--fs-*` tokens): h1 80px desktop and 52px phone, h2 60px and 40px, h3 34px and 28px, card titles 30px, lede about 21px, pull quotes and verses up to 51px, big stats up to 64px, buttons, nav and hero tags 24px, small text about 15px.
- **Layout:** 1240px content width, 16 to 40px side gutters, 64 to 112px section padding. Square corners (Immersive's cards keep a 3px radius).
- **Header:** black bar, 84px tall, 4px bottom rule in the site's brand color, 210px logo on the left, 24px nav with flat dropdowns, the header button on the right. Full nav at 1241px and up; phone menu at 1240px and below. An optional thin strip above it holds client logins.
- **Buttons:** 52px tall, square, 24px Bebas label, 2px border. Primary is a solid fill; secondary is an outline in the text color. On hover the fill inverts. One style on every site.
- **Footer:** black, with a 4px top rule in the brand color. Columns: logo, tagline and verse; contact details with the header button; link columns. Then a row of family logos ("Part of Vertical Life"), then copyright, social and legal links, and disclosures where a site needs them.
- **Surfaces:** each section sets `--bg --fg --accent --accent-ink --line` through a surface class, so blocks look right on any background without one-off overrides.
- **Shared colors:** black #000000, white #FFFFFF, Bold Yellow #FCC602 (the Vertical Life anchor) and Light Yellow #F4D75F (text highlights on black only). Vertical Life itself is black and yellow; each company adds its own color (Immersive two greens, Wealth purple, Studios red). No gray as a color, and no gradients beyond the faint metallic sheen under the grain texture on Life and Studios.

## Stack and commands

Astro 7 (static, `build.format: "file"`) with TinaCMS 3 click-to-edit, deployed on Vercel. Content is files in the repo, so every edit (person, Tina or AI) is a Git commit and can be rolled back.

```bash
npm install
npm run dev          # site + editor at localhost:4321/admin
npm run build        # scripts/build.mjs: tinacms build (local mode without TINA_TOKEN)
npm run check        # after a build: banned phrases, internal links, SEO basics, JSON-LD
npm run lighthouse   # after a build: Lighthouse on changed pages, every category 90+ (see Lighthouse)
npx tinacms audit    # content against the Tina schema
PORT=4321 HOST=127.0.0.1 node dist/server/entry.mjs   # serve the built site
```

- Pages load content through Tina's client, so Astro must run inside `tinacms`. `astro dev` on its own breaks pages.
- The local server 404s a route when both `x.html` and `x/` exist (for example `/blog`). Open `/blog.html` locally; Vercel serves `/blog` fine.
- Cloud sandboxes usually block Adobe Fonts, Squarespace images and `*.vercel.app`. Screenshots there show fallback fonts and broken images. Verify deploys with the Vercel MCP tools (`get_deployment`, `web_fetch_vercel_url`).

## Where things live

- `content/pages/*.json`: one file per page. `blocks` is the ordered list of sections; `_template` names the block. These files are the source of truth for prices, names and numbers.
- `content/posts/*.md`: blog posts (frontmatter plus Markdown).
- `content/settings/site.json`: site name, logos, header nav, header button, footer, contact details, family logos, social and legal links.
- `tina/config.ts`: schema for pages, blocks and posts. `tina/family-settings.ts`: the Site settings fields (shared).
- `src/components/blocks/`: one component per block template, registered in `src/components/BlockRenderer.astro`.
- `src/styles/family.css` (shared layout, type and buttons) loads first, then `src/styles/global.css` (this site's colors and textures only).
- `src/lib/tina.ts`, `src/lib/islands.ts`, `src/pages/tina-island/[name].ts`: click-to-edit plumbing. `tina-island` is the only on-demand route.
- `vercel.json`: redirects and headers. Add a redirect whenever a URL changes.

To add a block: add a template in `tina/config.ts`, a component in `src/components/blocks/`, register it in `BlockRenderer.astro`, and mark every editable element with `data-tina-field={tf(Astro.props, "field")}` (`tf(item, "field")` for list items).

## Family shell: keep it identical

These files are byte-identical in all four repos: `src/styles/family.css`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/components/Buttons.astro`, `tina/family-settings.ts`, `scripts/check.mjs`, `scripts/lighthouse.mjs`, and this family block of CLAUDE.md.

- They own everything in "Shared design system" above. A site changes only colors and textures, through tokens in its `global.css` (`--btn-*`, `--hdr-*`, `--ftr-*` and its surface classes). Blocks size text with the `--fs-*` tokens, never raw sizes.
- Never restyle the header, footer, buttons or type scale inside one site. If the shell has to change, change it here, copy the file to the other three repos, confirm with `md5sum`, and ship all four together. If the sibling repos aren't in this session, finish here and tell the user exactly which files still need syncing.
- Site-only banned phrases and allowed exceptions for `npm run check` go in `scripts/check.config.json`, not in `check.mjs`.

## Lighthouse: 90 or better in every category

Every agent that changes a site runs it through Google Lighthouse, and no change may leave a page under 90 in Performance, Accessibility, Best Practices or SEO, on mobile or desktop. A subagent can run it while you keep working, but the result comes back before you push.

- **Before you push:** `npm run build && npm run lighthouse`. It audits the home page, every page changed against `origin/main`, and the nav pages when a site-wide file changed (shell, styles, settings, layout, config). Add paths to cover more (`npm run lighthouse -- /team /work`), and use `npm run lighthouse -- --all` after a shell or design change.
- Any score under 90 fails the run and lists the audits costing the most points. Fix the cause in the same change. Never lower the bar, drop pages or edit the script to get a pass. If a page already scores under 90 on `main`, tell the user instead of working around it.
- Pages whose content file sets `"noindex": true` (the thank-you pages) stay out of search on purpose, so the script scores their SEO without the "blocked from indexing" audit and marks it with *. Never remove `noindex` from those pages to raise a score, and never add it to a real page: any other page that is blocked from indexing fails.
- **After the deploy is READY:** `npm run lighthouse -- --live` runs the same pages through Google PageSpeed Insights against the live build, the real-world score. It needs `PAGESPEED_API_KEY` (a free Google Cloud key with the PageSpeed Insights API enabled). If a live score is under 90, fix it or roll the deploy back right away and tell the user. Without a key, tell the user the live check was skipped.
- Cloud sandboxes can't load Adobe Fonts or Squarespace images, so local runs there read Performance high and log console errors (Best Practices about 96). That is known noise, not proof of real-world speed: the live run is the source of truth.

## Before you push

1. `npm run build && npm run check && npx tinacms audit && npm run lighthouse` all pass.
2. Look at every changed page at 1440px and 390px (Playwright is available in cloud sessions): no horizontal scroll, header and footer intact.
3. One logical change per commit, with a message that says what changed and why.

Pushing `main` deploys production in about a minute. Push only when the user asks. Once the deploy is READY, run `npm run lighthouse -- --live`.

<!-- VERTICAL FAMILY END -->
