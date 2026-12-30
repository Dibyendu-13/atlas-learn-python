# Security Audit

Date: 2026-12-30. Done by the AI that wrote the code, by reading it and attacking the running site. **It is not an independent review.**

## What there is to protect

There is no server, account, payment or stored personal data. The risks are what a learner's own browser runs, and the integrity of the published files.

## Attacks on the Python worker

Repeated after the fixes with the same programs.

| Program | Before | After |
|---|---|---|
| Read `https://pypi.org` | **Succeeded** | NetworkError |
| Replace `print`, or a file the site uses, then run another program | **Every later program was broken** | The next program works |
| Endless loop | Stop button works | Same |
| Step through `10 ** 10 ** 8` | **Hung with no way to stop** | Stopped after 10 seconds, with a message |
| Endless printing | Stopped at 100,000 characters; **froze Firefox** | Stopped in all three engines |
| Allocate memory until it fails | MemoryError; the next program works | Same |
| Endless recursion | RecursionError | Same |
| Read files on the computer | Not possible: the browser gives Python a virtual folder | Same |

## Checklist

| Topic | State |
|---|---|
| Arbitrary code execution | Only in the visitor's own browser, in a worker without access to the page |
| Sandbox escape | Relies on the browser and WebAssembly. Learners' code can still use the `js` module inside the worker and can request this site's own public files |
| Time, output, memory | 10 s for grading and recording, 100,000 characters, WebAssembly's limit. A plain run has no time limit but can be stopped |
| Cross-site scripting | Lesson HTML comes only from this repository. Learners' text is always shown as text. Each page allows only its own scripts, by hash |
| Clickjacking, type sniffing, permissions | Headers in `web/public/_headers` |
| Restored progress files | Size limit, and every value is checked before use |
| Third parties | YouTube's no-cookie player, only after a click |
| Secrets | None needed. A search for common key patterns found none |
| Dependencies | npm audit and pip-audit: 0 known vulnerabilities |
| Student privacy | Nothing leaves the browser |
| SQL injection, sign-in, authorization, sessions, API abuse, rate limits | Not applicable: these parts do not exist |
| AI prompt injection | Not applicable: there is no tutor |

`style-src` allows inline styles, because React and the code editor need them. The headers have not been checked on a live host.

## Rules for what may come later

**Server-side execution stays blocked** until someone outside the project has reviewed it. It needs: one short-lived machine for each run, no network, a read-only system, limits on processor, memory, processes, disk and time, no credentials inside, a separate cloud account, limits for each learner, and a tested way to switch it off.

**An AI tutor** must treat lesson text, code and learner messages as data. It gets no tools and no other learner's data, sends hints and not solutions, has a daily limit for each learner, and keeps its key on the server.

**Accounts** need a managed sign-in service, access rules on every row, export and deletion, and a privacy notice.
