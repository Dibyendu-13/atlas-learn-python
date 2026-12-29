"""Render slide decks, cheat sheets and the offline learning site from the written sources."""

import os
import re
from html import escape
from pathlib import Path

import yaml
from markdown_it import MarkdownIt
from pygments import highlight
from pygments.formatters import HtmlFormatter
from pygments.lexers import get_lexer_by_name
from pygments.util import ClassNotFound
from theme import BLUE, GREEN, LINE, MUTED, PANEL, RED, YELLOW, page


def highlight_code(code: str, language: str, _attributes: str) -> str:
    language = {"output": "text", "input": "text"}.get(language, language)
    try:
        lexer = get_lexer_by_name(language or "text", stripnl=False)
    except ClassNotFound:
        lexer = get_lexer_by_name("text", stripnl=False)
    return highlight(code, lexer, HtmlFormatter(nowrap=True))


MARKDOWN = MarkdownIt("commonmark", {"html": True, "highlight": highlight_code}).enable("table")


def to_html(markdown: str) -> str:
    html = MARKDOWN.render(markdown)
    # A linked demo is also embedded, so that it can be used without leaving the page.
    demo = re.compile(r'<p><a href="([^"]+-V\d+\.html)">([^<]+)</a></p>')
    return demo.sub(
        r'<figure><iframe class="demo" src="\1" title="\2" loading="lazy"></iframe>'
        r'<figcaption><a href="\1" target="_blank">\2 (full screen)</a></figcaption></figure>',
        html,
    )


def rebase_links(html: str, source: Path, page_folder: Path) -> str:
    """Make links written for a source file work from a site page.

    Links to lessons lead to their site pages; other local links are made relative to the page.
    """

    def replace(match: re.Match) -> str:
        attribute, link, anchor = match[1], match[2], match[3] or ""
        if re.match(r"[a-z]+:", link):
            return match[0]
        target = Path(os.path.normpath(source.parent / link))
        if target.parent.parent.name == "modules":
            target = page_folder.parent / target.parent.name / f"{target.name[:7]}.html"
        relative = Path(os.path.relpath(target, page_folder)).as_posix()
        return f'{attribute}="{relative}{anchor}"'

    return re.sub(r'(href|src)="([^"#]+)(#[^"]*)?"', replace, html)


def section_of(markdown: str, heading: str) -> str:
    """Return the text under a level-two heading, or an empty string."""
    match = re.search(
        rf"^## {re.escape(heading)}\n(.*?)(?=^## |\Z)", markdown, re.DOTALL | re.MULTILINE
    )
    return match[1].strip() if match else ""


# --- Slides --------------------------------------------------------------------------------

SLIDE = re.compile(
    r"^### (?P<title>.+?)\n+:::slide\n(?P<screen>.*?)^:::\n(?P<speech>.*?)(?=^### |\Z)",
    re.DOTALL | re.MULTILINE,
)


def parse_slides(script: str) -> list[dict]:
    """Each slide has a title, what is on screen, and what is said."""
    slides = SLIDE.finditer(section_of(script, "Slides and narration") + "\n")
    return [{key: value.strip() for key, value in slide.groupdict().items()} for slide in slides]


DECK_CSS = f"""
html, body {{ height: 100%; overflow: hidden; }}
.deck {{ height: 100%; display: flex; flex-direction: column; }}
.slide {{ display: none; flex: 1; min-height: 0; padding: 4vh 6vw 2vh; overflow: auto; }}
.slide.on {{ display: flex; flex-direction: column; }}
.slide h1 {{ font-size: clamp(26px, 4.2vw, 60px); line-height: 1.15; margin: 0 0 3vh; }}
.slide .screen {{ font-size: clamp(18px, 2.3vw, 34px); line-height: 1.45; flex: 1; min-height: 0;
  display: flex; flex-direction: column; justify-content: safe center; }}
.slide .screen li {{ margin-bottom: .5em; }} .slide .screen li::marker {{ color: {YELLOW}; }}
.slide .screen img {{ display: block; max-width: 100%; max-height: 62vh; margin: 0 auto; }}
.slide .screen iframe {{ width: 100%; height: 64vh; border: 1px solid {LINE}; border-radius: 10px; }}
.slide pre {{ font-size: clamp(15px, 1.9vw, 28px); }}
.slide.cover {{ justify-content: center; border-left: 1.2vw solid {YELLOW}; }}
.slide.cover p {{ color: {MUTED}; }} .slide.cover .screen {{ flex: 0 1 auto; }}
.speech {{ display: none; max-height: 28vh; overflow: auto; background: {PANEL};
  border-top: 2px solid {BLUE}; padding: 12px 6vw; font-size: 17px; }}
.said .speech {{ display: block; }}
.bar {{ display: flex; gap: 10px; align-items: center; padding: 10px 6vw; font-size: 16px; }}
.bar span {{ margin-left: auto; color: {MUTED}; }}
@media print {{ html, body {{ overflow: visible; height: auto; }} .bar, .speech {{ display: none; }}
  .slide {{ display: flex; height: 100vh; break-after: page; }} }}
"""

DECK_JS = """
const slides = [...document.querySelectorAll('.slide')], speech = [...document.querySelectorAll('.words')];
const byId = id => document.getElementById(id);
let at = Math.min(slides.length - 1, Math.max(0, (parseInt(location.hash.slice(1)) || 1) - 1));
let reading = false;
function speak() {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  if (!reading) return;
  // Short pieces avoid a browser limit that silently cuts off long speech.
  const parts = speech[at].textContent.match(/[^.!?]+[.!?]*\\s*/g) || [];
  parts.forEach((part, i) => {
    const line = new SpeechSynthesisUtterance(part); line.lang = 'en-US';
    if (i === parts.length - 1) line.onend = () => {
      if (reading && at < slides.length - 1) go(at + 1); else toggle(false); };
    speechSynthesis.speak(line); });
}
function toggle(on) { reading = on; byId('read').textContent = on ? 'Stop reading' : 'Read aloud'; speak(); }
function go(to) {
  at = Math.max(0, Math.min(slides.length - 1, to));
  slides.forEach((s, i) => s.classList.toggle('on', i === at));
  speech.forEach((s, i) => s.hidden = i !== at);
  byId('count').textContent = `${at + 1} / ${slides.length}`;
  byId('back').disabled = at === 0; byId('next').disabled = at === slides.length - 1;
  history.replaceState(null, '', `#${at + 1}`);
  if (reading) speak();
}
byId('next').onclick = () => go(at + 1); byId('back').onclick = () => go(at - 1);
byId('words').onclick = () => document.body.classList.toggle('said');
byId('read').onclick = () => toggle(!reading);
document.addEventListener('keydown', e => {
  if (['ArrowRight', 'PageDown'].includes(e.key)) go(at + 1);
  if (['ArrowLeft', 'PageUp'].includes(e.key)) go(at - 1);
  if (e.key === 'n') document.body.classList.toggle('said');
});
go(at);
"""


def place_visuals(screen: str, lecture_id: str, visuals: dict[str, dict]) -> str:
    """Replace ![](V1) on a slide with the finished visual."""

    def replace(match: re.Match) -> str:
        visual = visuals[match[1]]
        path = f"../../diagrams/{lecture_id[:3]}/{lecture_id}-{match[1]}"
        alt = escape(visual["alt"], quote=True)
        if visual["kind"] == "trace":
            return f'<iframe src="{path}.html" title="{alt}"></iframe>'
        return f'<img src="{path}.svg" alt="{alt}">'

    return re.sub(r"!\[\]\((V\d+)\)", replace, screen)


def deck(lecture: dict, script: str, visuals: list[dict]) -> str:
    known = {visual["id"]: visual for visual in visuals}
    slides, speech = [], []
    for index, slide in enumerate(parse_slides(script)):
        screen = to_html(place_visuals(slide["screen"], lecture["id"], known))
        kind = "slide cover" if index == 0 else "slide"
        slides.append(
            f'<section class="{kind}"><h1>{escape(slide["title"])}</h1>'
            f'<div class="screen">{screen}</div></section>'
        )
        speech.append(f'<div class="words" hidden>{to_html(slide["speech"])}</div>')
    body = (
        f'<main class="deck">{"".join(slides)}<div class="speech">{"".join(speech)}</div>'
        '<div class="bar"><button id="back">Back</button><button id="next">Next</button>'
        '<button id="words">Transcript</button><button id="read">Read aloud</button>'
        f'<span>{lecture["id"]} · <b id="count"></b></span></div></main>'
    )
    return page(f"{lecture['id']} {lecture['title']}", body, DECK_CSS, DECK_JS)


# --- Learning site -------------------------------------------------------------------------

SITE_CSS = f"""
.shell {{ display: grid; grid-template-columns: 290px minmax(0, 1fr); min-height: 100vh; }}
nav {{ background: {PANEL}; border-right: 1px solid {LINE}; padding: 20px; font-size: 15px; }}
nav .inner {{ position: sticky; top: 20px; max-height: calc(100vh - 40px); overflow: auto; }}
nav a {{ display: block; padding: 7px 10px; color: inherit; text-decoration: none; border-radius: 6px; }}
nav a:hover {{ background: {LINE}; }} nav a.here {{ color: {YELLOW}; font-weight: 600; }}
nav a.done::after {{ content: " ✓"; color: {GREEN}; }}
main {{ max-width: 860px; padding: 40px 48px 80px; }}
h1 {{ font-size: 36px; line-height: 1.2; margin: 0 0 8px; }} h2 {{ margin: 2.2em 0 .6em; font-size: 26px; }}
h3 {{ margin: 1.6em 0 .4em; font-size: 20px; }} .meta {{ color: {MUTED}; margin-top: 0; }}
img {{ max-width: 100%; display: block; margin: 24px 0; }} figure {{ margin: 24px 0; }}
iframe.demo {{ width: 100%; height: 560px; border: 1px solid {LINE}; border-radius: 10px; }}
figcaption {{ font-size: 15px; color: {MUTED}; }}
table {{ border-collapse: collapse; width: 100%; font-size: 16px; display: block; overflow-x: auto; }}
th, td {{ border: 1px solid {LINE}; padding: 8px 12px; text-align: left; vertical-align: top; }}
th {{ background: {PANEL}; }} blockquote {{ margin: 20px 0; padding: 2px 20px; background: {PANEL};
  border-radius: 8px; }}
details {{ background: {PANEL}; border-radius: 8px; padding: 12px 18px; margin: 12px 0; }}
summary {{ cursor: pointer; font-weight: 600; }}
fieldset {{ border: 1px solid {LINE}; border-radius: 10px; margin: 20px 0; padding: 16px 20px; }}
fieldset label {{ display: block; padding: 8px; border-radius: 6px; cursor: pointer; }}
fieldset label:hover {{ background: {PANEL}; }} .why {{ display: block; font-size: 16px; margin: 4px 0 0 28px; }}
[hidden] {{ display: none !important; }}
.right .why {{ color: {GREEN}; }} .wrong .why {{ color: {RED}; }}
.ends {{ display: flex; justify-content: space-between; gap: 16px; margin-top: 48px; }}
pre.source {{ max-height: 480px; }} fieldset pre {{ margin: 12px 0; }}
@media (max-width: 860px) {{ .shell {{ display: block; }} nav .inner {{ position: static; max-height: 220px; }}
  main {{ padding: 24px 20px 60px; }} }}
"""

SITE_JS = """
let done = {};
try { done = JSON.parse(localStorage.getItem('bootcamp-done') || '{}'); } catch {}
const mark = () => document.querySelectorAll('nav a[data-id]').forEach(a =>
  a.classList.toggle('done', !!done[a.dataset.id]));
document.querySelectorAll('form.quiz').forEach(form => form.addEventListener('submit', e => {
  e.preventDefault();
  const sets = [...form.querySelectorAll('fieldset')];
  const open = sets.filter(s => !s.querySelector('input:checked'));
  const result = form.querySelector('output');
  if (open.length) { result.textContent = `Answer every question first: ${open.length} left.`; return; }
  let score = 0;
  sets.forEach(s => s.querySelectorAll('label').forEach(l => {
    const input = l.querySelector('input'), correct = l.dataset.correct === '1';
    l.className = correct ? 'right' : input.checked ? 'wrong' : '';
    l.querySelector('.why').hidden = false;
    if (correct && input.checked) score++;
  }));
  result.textContent = `You scored ${score} out of ${sets.length}.` +
    (score / sets.length >= .7 ? ' Ready to move on.' : ' Review the explanations, then try again.');
  if (score / sets.length >= .7) { done[form.dataset.id] = 1;
    try { localStorage.setItem('bootcamp-done', JSON.stringify(done)); } catch {} mark(); }
}));
mark();
"""


def quiz_html(quiz: dict, quiz_id: str) -> str:
    questions = []
    for number, question in enumerate(quiz["questions"], 1):
        options = "".join(
            f'<label data-correct="{int(option.get("correct") is True)}">'
            f'<input type="radio" name="q{number}" value="{index}"> '
            f"{MARKDOWN.renderInline(str(option['text']))}"
            f'<span class="why" hidden>{"Correct. " if option.get("correct") else "Not quite. "}'
            f"{MARKDOWN.renderInline(str(option['why']))}</span></label>"
            for index, option in enumerate(question["options"])
        )
        prompt = to_html(str(question["prompt"]))
        questions.append(
            f"<fieldset><legend>Question {number}</legend>{prompt}{options}</fieldset>"
        )
    return (
        f'<form class="quiz" data-id="{quiz_id}">{"".join(questions)}'
        '<button type="submit">Check answers</button> <output role="status"></output></form>'
    )


def without_title(markdown: str) -> str:
    return re.sub(r"\A# .+\n", "", markdown)


def code_files(folder: Path, names: list[str]) -> str:
    parts = []
    for name in names:
        path = folder / name
        if path.exists():
            source = path.read_text(encoding="utf-8")
            language = "python" if path.suffix == ".py" else "text"
            parts.append(
                f"<h3><code>{name}</code></h3>"
                f'<pre class="source"><code>{highlight_code(source, language, "")}</code></pre>'
            )
    return "".join(parts)


def shell(title: str, section: dict, here: str, ready: set[str], content: str) -> str:
    links = ['<a href="../index.html">All sections</a>', f"<strong>{section['id']}</strong>"]
    for lecture in section["lectures"]:
        if lecture["id"] in ready:
            state = ' class="here" aria-current="page"' if lecture["id"] == here else ""
            links.append(
                f'<a href="{lecture["id"]}.html" data-id="{lecture["id"]}"{state}>'
                f"{escape(lecture['title'])}</a>"
            )
    quiz_id = f"{section['id']}-quiz"
    if quiz_id in ready:
        state = ' class="here" aria-current="page"' if here == quiz_id else ""
        links.append(f'<a href="{quiz_id}.html" data-id="{quiz_id}"{state}>Section assessment</a>')
    body = (
        f'<div class="shell"><nav aria-label="Section"><div class="inner">{"".join(links)}</div>'
        f"</nav><main>{content}</main></div>"
    )
    return page(title, body, SITE_CSS, SITE_JS)


def lecture_page(
    section: dict, lecture: dict, files: dict[str, Path], ready: set[str], site: Path
) -> str:
    read = {name: path.read_text(encoding="utf-8") for name, path in files.items()}

    def body(name: str) -> str:
        return rebase_links(to_html(without_title(read[name])), files[name], site)

    deck_link = f"../../presentations/{section['id']}/{files['slides'].name}"
    parts = [
        f"<h1>{escape(lecture['title'])}</h1>",
        f'<p class="meta">{lecture["id"]} · about {lecture["minutes"]} minutes of slides · '
        f'<a href="{deck_link}">Open the slides and narration</a></p>',
        body("notes.md"),
    ]
    if "main.py" in files:
        parts.append("<h2>Demonstration code</h2>")
        parts.append(
            code_files(
                files["main.py"].parent, ["main.py", "sample_input.txt", "expected_output.txt"]
            )
        )
    parts.append("<h2>Practice</h2>" + body("exercise.md"))
    if "starter.py" in files:
        parts.append(code_files(files["starter.py"].parent, ["starter.py"]))
    solution = body("solution.md")
    if "solution.py" in files:
        solution += code_files(files["solution.py"].parent, ["solution.py"])
    parts.append(f"<details><summary>Show the solutions</summary>{solution}</details>")
    parts.append("<h2>Check your understanding</h2>")
    parts.append(quiz_html(yaml.safe_load(read["quiz.yaml"]), lecture["id"]))
    order = [x["id"] for x in section["lectures"] if x["id"] in ready]
    if f"{section['id']}-quiz" in ready:
        order.append(f"{section['id']}-quiz")
    at = order.index(lecture["id"])
    back = f'<a href="{order[at - 1]}.html">Previous</a>' if at else "<span></span>"
    onward = f'<a href="{order[at + 1]}.html">Next</a>' if at + 1 < len(order) else ""
    parts.append(f'<div class="ends">{back}{onward}</div>')
    return shell(
        f"{lecture['title']} · {lecture['id']}", section, lecture["id"], ready, "".join(parts)
    )


def assessment_page(
    section: dict, quiz: dict, extras: list[Path], ready: set[str], site: Path
) -> str:
    quiz_id = f"{section['id']}-quiz"
    parts = [f"<h1>{escape(section['title'])}: assessment</h1>"]
    parts.append('<p class="meta">Pass mark: 70%. Take it without looking at the lessons.</p>')
    parts.append(quiz_html(quiz, quiz_id))
    for path in extras:
        task = re.sub(r"\A# ", "## ", path.read_text(encoding="utf-8"))
        parts.append(rebase_links(to_html(task), path, site))
        starters = sorted(x.name for x in path.parent.glob("*.py"))
        parts.append(code_files(path.parent, starters))
        answer = Path(*("solutions" if x == "exercises" else x for x in path.parts))
        text = without_title(answer.read_text(encoding="utf-8"))
        solution = rebase_links(to_html(text), answer, site)
        solution += code_files(answer.parent, ["solution.py"])
        parts.append(
            f"<details><summary>Show the solution and rubric</summary>{solution}</details>"
        )
    return shell(f"{section['id']} assessment", section, quiz_id, ready, "".join(parts))


def index_page(phases: list[dict], ready: set[str]) -> str:
    parts = ["<h1>The Complete Python Developer Bootcamp</h1>"]
    parts.append(f'<p class="meta">{sum("-L" in i for i in ready)} lectures ready to study.</p>')
    for phase in phases:
        rows = []
        for section in phase["sections"]:
            available = [x for x in section["lectures"] if x["id"] in ready]
            if available:
                link = f'<a href="{section["id"]}/{available[0]["id"]}.html">'
                rows.append(
                    f"<li>{link}{escape(section['title'])}</a>: {len(available)} lectures</li>"
                )
            else:
                rows.append(f"<li>{escape(section['title'])} (in production)</li>")
        parts.append(f"<h2>{escape(phase['title'])}</h2><ol>{''.join(rows)}</ol>")
    return page("Python Developer Bootcamp", f"<main>{''.join(parts)}</main>", SITE_CSS)


def cheat_sheet(section: dict, lessons: list[tuple[dict, str]]) -> str:
    """Collect the quick reference from every lesson in a section."""
    parts = [f"# {section['title']}: cheat sheet\n"]
    for lecture, lesson in lessons:
        parts.append(f"## {lecture['title']}\n\n{section_of(lesson, 'Quick reference')}\n")
    return "\n".join(parts)
