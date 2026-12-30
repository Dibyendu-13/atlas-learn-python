# Visual Audit

Date: 2026-12-30. Every page type was opened in Chrome at 360, 390, 768, 1024, 1440 and 1920px in light and dark: 132 views before the fixes (11 page types), 156 after (13). A program checked all of them for overflow, layout shift, touch target size and console errors. The AI that built the site looked at 38 of the pictures. **No designer or learner has judged it.**

![Before and after](docs/audit/before-after.webp)

| Check | Before | After |
|---|---|---|
| Page wider than the screen | 0 | 0 |
| Layout shift above 0.1 | 16 views (playground, review) | 0 |
| Touch targets under 24px | 0 | 0 |
| Console errors | 0 | 0 |

## Observations

| Topic | Judgement |
|---|---|
| Hierarchy | One main action per area. On a phone, two large buttons push Bolt below the first screen of the home page. Accepted: the first button is the main action |
| Navigation | There was no way back. Now `Back` is on every page except Home, and lessons show their place, such as "2 of 6" |
| Type | Readable at every width. Long section names wrapped to four lines beside the lesson buttons on phones; the link now says "All lessons" |
| Alignment | Header and content share their edges up to 1440px. At 1920px the content is centered and the header spreads wider. Accepted |
| Contrast | Passes AA in both themes, measured by axe |
| Code | Same colors in reader and editor. Long lines scroll |
| Diagrams | Unreadable when shrunk to a phone; they now keep their size and scroll |
| Dark theme | The first slide of a deck stays yellow and is bright at night. Open, minor |
| Tabs at 360px | The fifth tab is cut by the edge, which also shows that the row scrolls. Accepted |

## Regression pictures

`web/visual` holds 52 pictures (360 and 1440px, both themes). `npm run audit:pages` fails when more than 0.5% of a picture changes. The pictures were made on Linux; other systems draw letters slightly differently, so update them on the machine that runs the check.
