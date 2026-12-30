# Accessibility Audit

Date: 2026-12-30. Target: WCAG 2.2 AA. **Conformance is not claimed**, because no person has tested the site with assistive technology (IMP-19). Automatic tools find only part of the barriers.

## Automatic results

axe-core with the WCAG 2.0, 2.1, 2.2 A and AA rules and best practices, on 13 page types at 360 and 1440px in both themes: **0 violations**. Before: 22 views with one violation each (IMP-11). Lighthouse accessibility: 100 on six pages.

## Checked by reading the code and by browser tests

| Need | State |
|---|---|
| Keyboard | Every control is a real button, link or field. Lesson tabs and the stepper use arrow keys. Escape then Tab leaves the code editor, and the playground says so |
| Focus | A 3px outline with a color for each background |
| Skip link | First on every page |
| Names | Buttons with only an icon have a label |
| Announcements | Bolt's words, output, quiz results and progress messages are announced politely |
| Videos | Captions are part of the picture and a transcript is on the page. The site's own videos also have a caption file. YouTube still needs the `.srt` files |
| Diagrams | Each has a title and a full text description |
| Color | Right and wrong also use words and Bolt's face |
| Motion | None when the device asks for less |
| Touch | Main controls are 38px or taller; none is under 24px |
| Zoom | Nothing is cut off at 360px, close to a 1440px screen at 400% |
| Reading | US school grade 3 to 7 |

## Known gaps

- Screen readers, voice control and switch devices are untested.
- The step-by-step view announces the next line to run, but not which name moved.
- The quiz score is announced, but focus stays on the last answer.
