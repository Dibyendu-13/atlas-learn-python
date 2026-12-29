"""Turn visual specifications (YAML) into SVG diagrams and interactive HTML demos.

Each lecture has one file, diagrams/S03/S03-L02-title.yaml, holding a list of visuals.
Every visual has: id (V1), kind, title and alt. Kinds and their own fields:

  flow      nodes: [{label, sub?, color?}], direction?: right | down, loop?: label
  memory    states: [{caption?, names: {name: object_id}, objects: {id: [type, value]}}]
  compare   columns: [{title, color?, items: [text]}]
  terminal  lines: [text]   "$ " command, "! " error, "# " comment, anything else output
  trace     code: text, inputs?: [text]   interactive; recorded by running the code
"""

import json
import subprocess
import sys
import tempfile
import textwrap
from html import escape
from pathlib import Path

import yaml
from theme import (
    BACKGROUND,
    BLUE,
    COLORS,
    GREEN,
    LINE,
    MONO,
    MUTED,
    PANEL,
    RED,
    SANS,
    TEXT,
    YELLOW,
    page,
)

WIDTH = 960
MARGIN = 40


def text(x, y, content, size=18, fill=TEXT, anchor="start", mono=False, weight=400) -> str:
    family = MONO if mono else SANS
    return (
        f'<text x="{x:.0f}" y="{y:.0f}" font-size="{size}" fill="{fill}" text-anchor="{anchor}" '
        f'font-family="{family}" font-weight="{weight}" xml:space="preserve">'
        f"{escape(str(content))}</text>"
    )


def box(x, y, width, height, stroke=LINE, fill=PANEL, dash="") -> str:
    dashed = f' stroke-dasharray="{dash}"' if dash else ""
    return (
        f'<rect x="{x:.0f}" y="{y:.0f}" width="{width:.0f}" height="{height:.0f}" rx="10" '
        f'fill="{fill}" stroke="{stroke}" stroke-width="2"{dashed}/>'
    )


def arrow(path: str, color=MUTED) -> str:
    return (
        f'<path d="{path}" fill="none" stroke="{color}" stroke-width="2.5" '
        f'marker-end="url(#head)"/>'
    )


def wrap(content, width: float, size: int, mono=False) -> list[str]:
    columns = max(6, int(width / (size * (0.61 if mono else 0.54))))
    return textwrap.wrap(str(content), columns) or [""]


def svg(visual: dict, height: float, body: str) -> str:
    title = text(MARGIN, 44, visual["title"], 24, weight=700)
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {WIDTH} {height:.0f}" role="img" '
        f'aria-labelledby="t d"><title id="t">{escape(visual["title"])}</title>'
        f'<desc id="d">{escape(visual["alt"])}</desc>'
        f'<defs><marker id="head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" '
        f'markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="{MUTED}"/></marker></defs>'
        f'<rect width="{WIDTH}" height="{height:.0f}" rx="14" fill="{BACKGROUND}"/>'
        f"{title}{body}</svg>\n"
    )


def flow(visual: dict) -> str:
    nodes = visual["nodes"]
    parts = []
    if visual.get("direction") == "down":
        y = 72
        for index, node in enumerate(nodes):
            color = COLORS[node.get("color", "blue")]
            lines = wrap(node.get("sub", ""), 530, 17)
            height = max(58, 26 + 24 * len(lines))
            parts.append(box(MARGIN, y, WIDTH - 2 * MARGIN, height, color))
            labels = wrap(node["label"], 270, 19)
            top = y + height / 2 + 7 - 12 * (len(labels) - 1)
            parts += [
                text(64, top + 24 * i, s, 19, color, weight=700) for i, s in enumerate(labels)
            ]
            top = y + height / 2 + 6 - 12 * (len(lines) - 1)
            parts += [text(360, top + 24 * i, s, 17) for i, s in enumerate(lines)]
            if index < len(nodes) - 1:
                parts.append(arrow(f"M480 {y + height + 2:.0f}V{y + height + 26:.0f}"))
            y += height + 30
        return svg(visual, y, "".join(parts))

    gap = 44
    width = (WIDTH - 2 * MARGIN - gap * (len(nodes) - 1)) / len(nodes)
    labels = [wrap(node["label"], width - 24, 19) for node in nodes]
    subs = [wrap(node["sub"], width - 24, 16) if node.get("sub") else [] for node in nodes]
    height = max(44 + 25 * len(a) + 22 * len(b) for a, b in zip(labels, subs, strict=True))
    for index, node in enumerate(nodes):
        x = MARGIN + index * (width + gap)
        color = COLORS[node.get("color", "blue")]
        parts.append(box(x, 76, width, height, color))
        middle = x + width / 2
        y = 76 + 36
        for line in labels[index]:
            parts.append(text(middle, y, line, 19, color, "middle", weight=700))
            y += 25
        for line in subs[index]:
            parts.append(text(middle, y + 4, line, 16, TEXT, "middle"))
            y += 22
        if index < len(nodes) - 1:
            parts.append(arrow(f"M{x + width + 4:.0f} {76 + height / 2:.0f}h{gap - 8}"))
    bottom = 76 + height
    if visual.get("loop"):
        first, last = MARGIN + width / 2, WIDTH - MARGIN - width / 2
        parts.append(arrow(f"M{last:.0f} {bottom + 4:.0f}v34H{first:.0f}V{bottom + 6:.0f}"))
        parts.append(text(WIDTH / 2, bottom + 62, visual["loop"], 16, MUTED, "middle"))
        bottom += 44
    return svg(visual, bottom + 32, "".join(parts))


def memory(visual: dict) -> str:
    parts, y = [], 72
    for state in visual["states"]:
        if state.get("caption"):
            parts.append(text(MARGIN, y + 14, state["caption"], 18, MUTED))
            y += 36
        rows = max(len(state["names"]), len(state["objects"]))
        position = {}
        for index, (key, (kind, value)) in enumerate(state["objects"].items()):
            if len(str(value)) > 26:
                raise ValueError(f"memory value is over 26 characters: {value}")
            top = y + index * 70
            position[key] = top + 27
            used = key in state["names"].values()
            parts.append(
                box(480, top, 440, 54, GREEN if used else LINE, dash="" if used else "6 5")
            )
            parts.append(text(500, top + 34, kind, 16, MUTED))
            parts.append(text(608, top + 34, value, 19, TEXT if used else MUTED, mono=True))
        for index, (name, target) in enumerate(state["names"].items()):
            top = y + index * 70
            parts.append(box(MARGIN + 20, top + 4, 230, 46, BLUE))
            parts.append(f'<circle cx="{MARGIN + 38}" cy="{top + 27}" r="4" fill="{BLUE}"/>')
            parts.append(text(MARGIN + 54, top + 34, name, 19, BLUE, mono=True))
            parts.append(
                arrow(
                    f"M294 {top + 27}C380 {top + 27} 390 {position[target]} 474 {position[target]}"
                )
            )
        y += rows * 70 + 14
    return svg(visual, y + 14, "".join(parts))


def compare(visual: dict) -> str:
    columns = visual["columns"]
    gap = 28
    width = (WIDTH - 2 * MARGIN - gap * (len(columns) - 1)) / len(columns)
    wrapped = [[wrap(item, width - 66, 17) for item in column["items"]] for column in columns]
    height = 74 + max(sum(24 * len(lines) + 12 for lines in items) for items in wrapped)
    parts = []
    for index, column in enumerate(columns):
        x = MARGIN + index * (width + gap)
        color = COLORS[column.get("color", "blue")]
        parts.append(box(x, 72, width, height, color))
        parts.append(text(x + 22, 108, column["title"], 20, color, weight=700))
        y = 144
        for lines in wrapped[index]:
            parts.append(f'<circle cx="{x + 28:.0f}" cy="{y - 6}" r="4" fill="{color}"/>')
            for line in lines:
                parts.append(text(x + 44, y, line, 17))
                y += 24
            y += 12
    return svg(visual, 72 + height + 28, "".join(parts))


def terminal(visual: dict) -> str:
    lines = visual["lines"]
    height = 62 + 28 * len(lines)
    parts = [box(MARGIN, 72, WIDTH - 2 * MARGIN, height)]
    parts += [
        f'<circle cx="{66 + 22 * i}" cy="94" r="6" fill="{color}"/>'
        for i, color in enumerate((RED, YELLOW, GREEN))
    ]
    for index, line in enumerate(lines):
        color = {"$ ": YELLOW, "! ": RED, "# ": MUTED}.get(line[:2], TEXT)
        shown = line[2:] if line[:2] == "! " else line
        if len(shown) > 80:
            raise ValueError(f"terminal line is over 80 characters: {shown}")
        parts.append(text(62, 132 + 28 * index, shown, 17, color, mono=True))
    return svg(visual, 72 + height + 28, "".join(parts))


RECORDER = r"""
import io, json, sys, types
source, inputs = json.loads(sys.stdin.read())
steps, output = [], io.StringIO()
supplied = iter(inputs)
def ask(prompt=""):
    answer = next(supplied)
    output.write(f"{prompt}{answer}\n")
    return answer
def describe(value):
    text = repr(value)
    kind = type(value).__name__
    shared = id(value) if isinstance(value, (list, dict, set)) else 0
    return [kind, text if len(text) <= 60 else text[:57] + "...", shared]
def names(scope):
    hidden = (types.ModuleType,)
    return {k: describe(v) for k, v in scope.items() if not k.startswith("__")
            and k != "input" and not isinstance(v, hidden)}
def record(frame, line, note=""):
    stack = []
    while frame:
        if frame.f_code.co_filename == "demo.py":
            label = frame.f_code.co_name
            label = "main program" if label == "<module>" else f"{label}()"
            stack.append([label, names(frame.f_locals)])
        frame = frame.f_back
    if len(steps) >= 400: raise RuntimeError("demo has over 400 steps")
    steps.append(dict(line=line, stack=stack[::-1], output=output.getvalue(), note=note))
def tracer(frame, event, arg):
    if frame.f_code.co_filename != "demo.py": return None
    if event == "line": record(frame, frame.f_lineno)
    return tracer
scope = {"__name__": "__main__", "input": ask}
real = sys.stdout
sys.stdout = output
error = ""
try:
    code = compile(source, "demo.py", "exec")
    sys.settrace(tracer)
    exec(code, scope)
except Exception as exc:
    error = f"{type(exc).__name__}: {exc}"
finally:
    sys.settrace(None); sys.stdout = real
steps.append(dict(line=0, stack=[["main program", names(scope)]], output=output.getvalue(),
                  note=error or "Finished"))
print(json.dumps(steps))
"""

TRACE_CSS = f"""
body {{ padding: 20px 24px; font-size: 16px; }} h1 {{ font-size: 21px; margin: 0 0 12px; }}
.grid {{ display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 16px; }}
.panel {{ background: {PANEL}; border: 1px solid {LINE}; border-radius: 10px; padding: 14px; }}
.panel h2 {{ margin: 0 0 8px; font-size: 14px; color: {MUTED}; font-weight: 600; }}
.code div {{ font: 16px/1.7 {MONO}; white-space: pre-wrap; overflow-wrap: anywhere;
  padding: 0 8px 0 calc(8px + 2em); text-indent: -2em; border-radius: 4px;
  border-left: 4px solid transparent; }}
.code div.now {{ background: #33331f; border-left-color: {YELLOW}; }}
.code b {{ display: inline-block; width: 2em; text-indent: 0; color: {MUTED}; font-weight: 400; }}
.frame {{ border: 1px solid {LINE}; border-radius: 8px; padding: 8px 10px; margin-bottom: 8px; }}
.frame.top {{ border-color: {BLUE}; }} .frame h3 {{ font-size: 14px; margin: 0 0 6px; }}
.name {{ display: grid; grid-template-columns: 9em 1fr; gap: 8px; font: 15px/1.7 {MONO}; }}
.name span:first-child {{ color: {BLUE}; }} .name.changed {{ background: #33331f; }}
.name i {{ color: {MUTED}; font-style: normal; font-size: 13px; }}
.name em {{ color: {YELLOW}; font: 13px {SANS}; }}
.out {{ font: 15px/1.6 {MONO}; white-space: pre-wrap; min-height: 3em; }}
.bar {{ display: flex; gap: 10px; align-items: center; margin: 14px 0; flex-wrap: wrap; }}
.error {{ color: {RED}; }} @media (max-width: 640px) {{ .grid {{ grid-template-columns: 1fr; }} }}
"""

TRACE_JS = """
const data = JSON.parse(document.getElementById('data').textContent);
const el = id => document.getElementById(id);
let at = 0;
const esc = s => s.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
el('code').innerHTML = data.code.map((l, i) =>
  `<div data-line="${i + 1}"><b>${i + 1}</b>${esc(l)}</div>`).join('');
function draw() {
  const step = data.steps[at], before = at ? data.steps[at - 1] : null;
  document.querySelectorAll('#code div').forEach(d => {
    const now = +d.dataset.line === step.line;
    d.classList.toggle('now', now);
    if (now) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
  });
  const owners = {};
  step.stack.forEach(f => Object.entries(f[1]).forEach(([n, v]) => {
    if (v[2]) (owners[v[2]] ??= []).push(n); }));
  el('memory').innerHTML = step.stack.map(([label, vars], depth) => {
    const old = before?.stack[depth]?.[0] === label ? before.stack[depth][1] : {};
    const rows = Object.entries(vars).map(([n, v]) => {
      const changed = before && (!old[n] || old[n][1] !== v[1]);
      const shared = v[2] && owners[v[2]].length > 1;
      return `<div class="name${changed ? ' changed' : ''}"><span>${esc(n)}</span><span>${esc(v[1])}
        <i>${v[0]}</i>${shared ? ' <em>shared object</em>' : ''}</span></div>`; }).join('');
    const top = depth === step.stack.length - 1 ? ' top' : '';
    return `<div class="frame${top}"><h3>${esc(label)}</h3>${rows || '<i>no names yet</i>'}</div>`;
  }).join('');
  el('out').textContent = step.output;
  const last = at === data.steps.length - 1;
  el('status').textContent = `Step ${at + 1} of ${data.steps.length}. ` +
    (last ? step.note : `Line ${step.line} is about to run.`);
  el('status').className = last && step.note !== 'Finished' ? 'error' : '';
  el('back').disabled = el('first').disabled = at === 0;
  el('next').disabled = last;
}
const move = to => { at = Math.max(0, Math.min(data.steps.length - 1, to)); draw(); };
el('next').onclick = () => move(at + 1);
el('back').onclick = () => move(at - 1);
el('first').onclick = () => move(0);
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') move(at + 1);
  if (e.key === 'ArrowLeft') move(at - 1);
});
draw();
"""


def record_trace(code: str, inputs: list[str]) -> list[dict]:
    """Run code in a separate interpreter and return its state before every line."""
    with tempfile.TemporaryDirectory() as folder:
        result = subprocess.run(
            [sys.executable, "-X", "utf8", "-c", RECORDER],
            input=json.dumps([code, [str(x) for x in inputs]]),
            capture_output=True,
            text=True,
            encoding="utf-8",
            cwd=folder,
            timeout=20,
        )
    if result.returncode:
        raise ValueError(f"trace failed: {result.stderr[-400:]}")
    steps = json.loads(result.stdout)
    # Object identities differ on every run; number them so that output is reproducible.
    numbers: dict[int, int] = {}
    for step in steps:
        for _, names in step["stack"]:
            for value in names.values():
                if value[2]:
                    value[2] = numbers.setdefault(value[2], len(numbers) + 1)
    return steps


def trace(visual: dict) -> str:
    code = visual["code"].rstrip("\n")
    steps = record_trace(code + "\n", visual.get("inputs", []))
    data = json.dumps({"code": code.split("\n"), "steps": steps}, ensure_ascii=False)
    body = (
        f"<h1>{escape(visual['title'])}</h1><p hidden>{escape(visual['alt'])}</p>"
        '<div class="grid"><div class="panel code"><h2>Program</h2><div id="code" '
        'style="padding:0;border:0"></div></div>'
        '<div><div class="panel"><h2>Names and their values</h2><div id="memory"></div></div>'
        '<div class="panel" style="margin-top:16px"><h2>Output</h2><div id="out" class="out">'
        "</div></div></div></div>"
        '<div class="bar"><button id="first">Restart</button><button id="back">Back</button>'
        '<button id="next">Next step</button><span id="status" role="status"></span></div>'
        f'<script type="application/json" id="data">{data.replace("<", chr(92) + "u003c")}</script>'
    )
    return page(visual["title"], body, TRACE_CSS, TRACE_JS)


KINDS = {
    "flow": (flow, ".svg"),
    "memory": (memory, ".svg"),
    "compare": (compare, ".svg"),
    "terminal": (terminal, ".svg"),
    "trace": (trace, ".html"),
}


def load_visuals(path: Path) -> list[dict]:
    return yaml.safe_load(path.read_text(encoding="utf-8")) or []


def visual_path(spec: Path, visual: dict) -> Path:
    """diagrams/S03/S03-L02-title.yaml and V1 become diagrams/S03/S03-L02-V1.svg."""
    return spec.with_name(f"{spec.name[:7]}-{visual['id']}{KINDS[visual['kind']][1]}")


def build_visuals(spec: Path) -> list[Path]:
    built = []
    for visual in load_visuals(spec):
        renderer, _ = KINDS[visual["kind"]]
        target = visual_path(spec, visual)
        target.write_text(renderer(visual), encoding="utf-8")
        built.append(target)
    return built
