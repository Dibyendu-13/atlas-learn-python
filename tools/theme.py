"""Shared visual identity. Every slide, diagram, demo and page takes its look from here."""

from html import escape

BACKGROUND = "#0F1724"
PANEL = "#182235"
LINE = "#33425C"
TEXT = "#F4F7FB"
MUTED = "#A9B6C9"
BLUE = "#5AA9E6"
YELLOW = "#FFD343"
GREEN = "#5FD38D"
RED = "#FF7B7B"
COLORS = {"blue": BLUE, "yellow": YELLOW, "green": GREEN, "red": RED, "muted": MUTED}
SANS = "Inter, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
MONO = "'JetBrains Mono', 'SF Mono', Consolas, 'DejaVu Sans Mono', monospace"

BASE_CSS = f"""
:root {{ color-scheme: dark; }}
* {{ box-sizing: border-box; }}
body {{ margin: 0; background: {BACKGROUND}; color: {TEXT}; font: 18px/1.65 {SANS}; }}
a {{ color: {BLUE}; }}
code, pre {{ font-family: {MONO}; }}
code {{ background: {PANEL}; padding: .1em .35em; border-radius: 4px; font-size: .9em; }}
pre {{ background: {PANEL}; border: 1px solid {LINE}; border-radius: 8px; padding: 16px 20px;
  overflow-x: auto; line-height: 1.5; font-size: 16px; }}
pre code {{ background: none; padding: 0; font-size: inherit; }}
button {{ font: inherit; color: {TEXT}; background: {PANEL}; border: 1px solid {LINE};
  border-radius: 8px; padding: 8px 16px; cursor: pointer; }}
button:hover:not(:disabled) {{ border-color: {BLUE}; }}
button:disabled {{ opacity: .4; cursor: default; }}
:focus-visible {{ outline: 3px solid {YELLOW}; outline-offset: 2px; }}
.k, .kn, .kc, .kd, .ow {{ color: {BLUE}; }} .s1, .s2, .sa, .se, .sd, .si {{ color: {GREEN}; }}
.c1, .cm {{ color: {MUTED}; }} .mi, .mf {{ color: {YELLOW}; }} .nb, .nf {{ color: #C3B1F5; }}
.gt, .gr, .ne {{ color: {RED}; }} .gp {{ color: {MUTED}; }}
"""


def page(title: str, body: str, css: str = "", script: str = "") -> str:
    """Return a complete HTML page with no external dependencies."""
    return (
        '<!doctype html>\n<html lang="en"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width, initial-scale=1">'
        f"<title>{escape(title)}</title><style>{BASE_CSS}{css}</style></head>\n"
        f"<body>{body}" + (f"<script>{script}</script>" if script else "") + "</body></html>\n"
    )
