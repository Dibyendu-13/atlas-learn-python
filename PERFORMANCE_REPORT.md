# Performance Report

Date: 2026-12-30. **Laboratory numbers only.** Lighthouse simulated a mid-range phone on slow 4G against a local copy of the site with compression. There are no real visitors, so there is no field data and INP is unknown. Total blocking time stands in for it here.

| Page | Score | Largest paint (s) | Blocking (ms) | Layout shift | KB |
|---|---|---|---|---|---|
| Home | 99 → 96 | 0.8 → 0.8 | 110 → 227 | 0.002 → 0.038 | 829 → 640 |
| Course | 100 → 100 | 0.8 → 0.9 | 48 → 57 | 0.013 → 0 | 625 → 552 |
| Video lesson | 95 → 99 | **3.0 → 2.2** | 55 → 60 | 0.021 → 0 | 616 → 448 |
| Lesson | 91 → 96 | 0.9 → 0.9 | 195 → 235 | **0.154 → 0** | 555 → 534 |
| Playground | 91 → 97 | 0.8 → 0.8 | 143 → 185 | **0.167 → 0** | 522 → 466 |
| Review | 86 → 100 | 2.7 → 0.8 | 44 → 66 | **0.213 → 0.009** | 432 → 400 |

Median of three runs, before → after. Blocking time varies from run to run by about 100 ms on this machine, so its small changes mean little. Home is slightly lower than before; the likely cost is the code editor starting at once.

| Target | Result |
|---|---|
| Score of 95 or more | Met on all six pages |
| Largest paint within 2.5 s | Met |
| Layout shift within 0.1 | Met here; 0.149 on a lesson at 200 KB/s (IMP-23) |
| INP within 200 ms | **Unverified** |

## Python

Python is a separate 13 MB download (less when compressed), fetched after the page is ready and then kept by the browser. The first run took about 3 seconds on this machine. Later runs take a fraction of a second. On a slow connection the first run will take much longer; the page says that it is loading.
