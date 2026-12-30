# Design System

The site is Leo and Bolt's world, so that a video, a lesson and the home page feel like one place. The source of truth is `web/app/globals.css`. This page explains the reasons.

## Principles

1. **Paper is for people. The dark screen is for the computer.** Explanations sit on a light page. Code, output and diagrams sit on Bolt's screen (`.night`), which looks the same in both themes.
2. **Color has a job.** Yellow: where you are, or the thing to press. Orange: the page you are on in the main menu, and progress on the home page. Grey text is never used for something that can be pressed in the menu or a lesson, because it looks disabled. Green: done or correct. Red: wrong. Nothing is colored for decoration alone, except the home page bands.
3. **Characters react; they do not decorate.** Bolt's face shows a result. Leo appears when a page would otherwise be empty.
4. **Motion answers an action.** Bolt talks while a program runs. Nothing moves on scroll. All motion stops when the device asks for less.
5. **Every page has a way back** (`Back`), and names where it goes.

## Tokens

| Role | Light | Dark | On Bolt's screen |
|---|---|---|---|
| `--ground` page | `#ffffff` | `#101a2a` | `#17263c` |
| `--wash` quiet area | `#edf4fb` | `#17243a` | `#22344f` |
| `--ink` text | `#1e1d29` | `#f4f7fb` | `#f4f7fb` |
| `--soft` secondary text | `#55586b` | `#a9b6c9` | `#a9b6c9` |
| `--line` borders | `#d3dde8` | `#2f415d` | `#33496a` |
| `--link` | `#125e9c` | `#7cc0f2` | `#7cc0f2` |
| `--ok` / `--bad` | `#1a7746` / `#b3263f` | `#5fd38d` / `#ff8f8f` | as dark |
| `--main` main button | ink | yellow | yellow |

Fixed brand colors: yellow `#ffd343`, blue `#5aa9e6`, orange `#e8663d`, mint `#8ff0e0` (what the computer says).

## Type

- **Anek Latin**, 750 to 800: headings only.
- **Atkinson Hyperlegible Next**: everything else. Its letters are hard to confuse (`I l 1`, `O 0`), which matters when learners copy code.
- **Atkinson Hyperlegible Mono**: code.
- Body text is 18px at line height 1.6, in lines of at most 46rem. Nothing is smaller than 16px, except the type labels on objects (14px), code previews and the keyboard hint.
- Fonts are served from the site and have size-matched fallbacks, so text barely moves when they arrive.

## Space, shape and size

- Spacing follows steps of 0.25rem. Sections of the home page are 3.5 to 7rem apart.
- Radius: 10px for controls, 12px for options and pictures, 14 to 16px for panels.
- There are no shadows, except under the search window, which floats above the page.
- Buttons are at least 44px tall. Small filter buttons are 38px.
- Layout changes at 80rem (contents list), 64rem (one column) and 44rem (phone). Tested at 360, 390, 768, 1024, 1440 and 1920px.

## Components

| Component | Use | States |
|---|---|---|
| Button | `primary` once per area; plain; `quiet` for filters; `big` for the main step | hover, focus, pressed, disabled |
| Back, Trail | Top of every page except Home | |
| Program | An example to run, edit and step through | idle, loading, running, asking, stopped, error |
| Workbench | An exercise or the playground | also: checking, correct, wrong with a comparison |
| Stepper | Names tied to objects | the moved name turns yellow |
| Question | Quiz and review | open, right, wrong, with a reason for every option |
| Lesson card | Course page | open, up next, done |
| Verdict | A result, with Bolt's face | right, wrong |

Loading, empty and error states say what is happening and what to do next. Examples: "Waking up Python. The first time takes a few seconds." and "Nothing to review today. 2 questions come back from Friday."

## Diagrams

`tools/visuals.py` draws every diagram with its own fixed dark palette and a text description. On phones a diagram keeps a readable size and scrolls sideways.

## Code colors

Keywords blue, text green, numbers yellow, functions violet, comments grey. The reader and the editor share them.

## Avoid

Gradients, glass effects, shadows on cards, cards around text that is not an item in a list, labels in capitals, and any picture that does not help.
