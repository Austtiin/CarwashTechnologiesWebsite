# Website polish report, January 2027

Nothing has been committed or deployed.

## Most important finding
The live site is `www.carwashtechnologiesmn.com`, but its canonical tags, sitemap, robots.txt, structured data and social tags pointed to `www.carwashtechnologies.com`, which resolves to `127.0.0.1`. This told search engines the real pages lived at an unreachable address. All of these now use the `mn` domain. A web search for the company name found directory listings but no official website, which is consistent with this problem (not proof of it).

## What changed
- **WashLink Login**: header (tablet and up), mobile menu, footer.
- **SDS quick link**: "SDS" button in the header at every screen size, plus buttons in the mobile menu and footer.
- **SDS page**: search first, compact rows, 30 per page, direct View and Download links, alphabetical. Removed the "Updated" date (it was the build date) and raw filenames.
- **Header**: full desktop menu now starts at 1280px; narrower screens use the menu button. No overlap at 320 to 1920px.
- **Typography**: global styles were overriding size classes. Headline and paragraph sizes now display as written.
- **Accessibility**: contrast fixes, visible focus ring, skip link, Escape closes menus, reduced-motion support, home form labels, page landmarks.
- **SEO**: sitemap lists only real pages with matching URLs, social image on pages that lacked one, duplicated brand removed from titles, opening hours and founding year in business data.
- **Other**: equipment stats no longer overlap; `npm audit fix` cleared one high-severity dependency.

## Before and after
![Home](home-before-after.jpg)
![SDS desktop](sds-before-after.jpg)
![SDS mobile](sds-mobile-before-after.jpg)

Left is before, right is after.

## Measurements (local build, Lighthouse mobile)
| Page | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Home | 86 to 86 | 96 to 100 | 96 | 100 |
| SDS | 88 to 88 | 98 to 100 | 96 | 100 |
| Contact | 93 to 93 | 100 to 100 | 96 | 100 |

- Largest Contentful Paint: home 4.1s to 4.2s, SDS 3.8s to 3.6s, contact 3.2s. All above the 2.5s "good" mark.
- Layout shift is near zero.
- Lighthouse scored SEO 100 before the fix too: it does not check whether the canonical domain works.
- The automated accessibility scan covered 31 pages and is not a full WCAG 2.2 audit. No screen reader testing was done.
- No broken internal links or missing images found.

Checks run: production build, the repository site test, and header, menu, search, filter and link behaviour checks in Chrome. Firefox and Safari were not tested. Lint on changed files reports one error in `Navigation.tsx` on a line that predates this work.

## SEO opportunities (recommendations, no search-volume data)
Phrases to target, most of which already have a page:
- car wash equipment distributor Minnesota; car wash installation Minnesota
- car wash repair Forest Lake / Twin Cities; emergency car wash repair Minnesota
- car wash chemical supplier Minnesota
- truck wash equipment North Dakota; self-serve car wash parts Wisconsin
- seasonal (untested assumption): winterizing and freeze protection in fall, salt and underbody wash in winter

Actions, in order:
1. Verify the `mn` domain in Google Search Console and Bing Webmaster Tools, then submit the sitemap.
2. Claim the Google Business Profile and make name, address and phone match the site.
3. Add real project case studies. One flagship project is shown today.
4. Shorten long page descriptions. The `keywords` tags are ignored by Google and can be removed.

## Competitors seen
- **Autowash Systems** (New Prague) was the most prominent in three searches. Directory listings describe equipment, chemicals and service across MN, ND, SD, IA and WI, with warehouse locations named. This is the closest competitor found.
- **Janesville Car Wash Supply** (Savage), **Hydra-Flex** and **CarWashSoap.com** (Lakeville) appear as supply or chemical competitors.

This came from directory listings; competitor websites and rankings were not analysed.

## Needs your decision
1. **Domain**: if you plan to move to `carwashtechnologies.com`, say so. Its email records exist, but its website does not respond.
2. **Confirm these claims or remove them**: 1000+ service calls, 98% satisfaction, 99+ installs, 48-hour delivery, "certified technicians". The chemical page also discusses Illinois delivery, outside the four listed states.
3. **Vendor images**: permission for D&S, Eurovac, AVW and InterClean images is still open in TODO.md.
4. **Microsoft Clarity is blocked** by the site's Content Security Policy, although the cookie banner names it. Allowing it would start session recording for visitors who accept.
5. **Bare domain**: `https://carwashtechnologiesmn.com` (no www) did not respond correctly to a header check and redirects through plain http. Fix the forwarding at the DNS provider.

## Security review (basic)
- Live headers include HSTS, CSP, frame blocking, Referrer-Policy and Permissions-Policy. The CSP still allows inline scripts.
- `npm audit` (production) and NuGet vulnerability checks are clean.
- The contact form has a rate limit and honeypot. The limit is held in memory, so it resets when the API restarts.
- No penetration testing or full secret scan was done.

## Readiness
Ready to deploy after you review the screenshots and confirm the domain. The claims and image permissions above are worth settling but were already live.

## Follow-up: images, tab icon and preview card
- **Image loading**: the build now makes resized copies of every photo and logo (`web/public/sized`, not committed) and the browser picks the size it needs. Originals are unchanged.
- Image download, before to after: flagship project page 3244 to 1086 KB on a phone and 2065 to 625 KB on a laptop; home 1875 to 1188 KB on a phone. A few already light pages grew by up to 31 KB.
- **Tab icon**: square "CW" mark in the logo typeface. The wide logo was being shrunk into a square.
- **Preview card** for search and social links: `share-card.jpg`. Google chooses its own result thumbnails, so it may not use this one.
- To redo the icon or card: `node scripts/render-brand-images.js`, then build.
- The home banner photo has a small sparkle watermark in its bottom-right corner, typical of AI image generators. Consider replacing it with a real job-site photo.
- The deployed output is about 360 MB, nearly all SDS PDFs. This was already true before these changes.

![Preview card](share-card-preview.jpg)
