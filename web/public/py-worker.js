// Runs learners' programs in a separate thread, so an endless loop never freezes the page.
const version = new URL(self.location.href).searchParams.get("v");
const LIMIT = 100_000;

const tab = Math.random().toString(36).slice(2);
let asked = 0;
let answers = null; // answers supplied in advance, or null to ask the person
let written = 0;

/** Ask input-worker.js something and pause until it replies. Null when it is not there. */
function request(path) {
  const call = new XMLHttpRequest();
  call.open("GET", `/__input/${path}`, false);
  try {
    call.send();
  } catch {
    return null;
  }
  return call.getResponseHeader("X-Input") ? call : null;
}

// Every run starts clean: one program must never change what the next program sees.
const HARNESS = `
import builtins, json, linecache, os, shutil, sys, traceback

WORK = "/home/pyodide/work"
KEPT = {
    "builtins": dict(vars(builtins)),
    "modules": dict(sys.modules),
    "path": [WORK, *sys.path],
    "streams": (sys.stdin, sys.stdout, sys.stderr),
    "hook": sys.excepthook,
    "depth": sys.getrecursionlimit(),
    "environment": dict(os.environ),
}

def start_clean():
    names = vars(builtins)
    names.update(KEPT["builtins"])
    for name in set(names) - set(KEPT["builtins"]):
        del names[name]
    sys.modules.update(KEPT["modules"])
    for name in set(sys.modules) - set(KEPT["modules"]):
        del sys.modules[name]
    sys.path[:] = KEPT["path"]
    sys.stdin, sys.stdout, sys.stderr = KEPT["streams"]
    sys.excepthook = KEPT["hook"]
    sys.settrace(None)
    sys.setrecursionlimit(KEPT["depth"])
    os.environ.clear()
    os.environ.update(KEPT["environment"])
    os.chdir("/")
    shutil.rmtree(WORK, ignore_errors=True)
    os.makedirs(WORK)
    os.chdir(WORK)
    linecache.clearcache()

def run_program(source, name):
    start_clean()
    with open(name, "w", encoding="utf-8") as file:
        file.write(source)
    for stream in (sys.stdout, sys.stderr):
        stream.reconfigure(write_through=True)
    try:
        exec(compile(source, name, "exec"), {"__name__": "__main__"})
        return True
    except SystemExit:
        return True
    except BaseException as error:
        lines = traceback.format_exception(type(error), error, error.__traceback__.tb_next)
        KEPT["streams"][2].write("".join(lines))
        return False

def record_program(recorder, source, answers):
    start_clean()
    tools = {"__name__": "recorder"}
    exec(compile(recorder, "recorder.py", "exec"), tools)
    return json.dumps(tools["record"](source, json.loads(answers)))
`;

function answer() {
  flush();
  if (answers) {
    if (!answers.length) return undefined;
    const text = answers.shift() + "\n";
    // Show supplied answers after their questions, as a terminal would.
    self.postMessage({ type: "write", stream: "typed", text });
    return text;
  }
  const id = `${tab}-${++asked}`;
  self.postMessage({ type: "ask", id });
  for (;;) {
    const reply = request(`ask?id=${id}`);
    if (!reply) return undefined;
    if (reply.status === 200) return reply.responseText + "\n";
  }
}

// Short output is shown at once. A program that prints without end sends larger pieces, because
// thousands of small messages would keep the page too busy to stop it.
const CHATTY = 5_000;
let held = { stream: "", text: "" };
function flush() {
  if (held.text) self.postMessage({ type: "write", ...held });
  held = { stream: "", text: "" };
}
function show(stream, text) {
  if (held.stream !== stream) flush();
  held = { stream, text: held.text + text };
  if (written < CHATTY || held.text.length > 2_000) flush();
}

const send = (stream) => {
  const decoder = new TextDecoder();
  return {
    isatty: false,
    write(buffer) {
      written += buffer.length;
      const text = decoder.decode(buffer.slice(), { stream: true });
      if (written <= LIMIT) show(stream, text);
      else if (written - buffer.length <= LIMIT) {
        flush();
        self.postMessage({ type: "flood" });
      }
      return buffer.length;
    },
  };
};

const starting = (async () => {
  const { loadPyodide } = await import(`/pyodide/${version}/pyodide.mjs`);
  const python = await loadPyodide({ indexURL: `/pyodide/${version}/` });
  python.setStdin({ stdin: answer, isatty: false, autoEOF: true });
  python.setStdout(send("out"));
  python.setStderr(send("error"));
  python.runPython(HARNESS);
  const recorder = await (await fetch("/recorder.py")).text();
  const [runProgram, recordProgram] = ["run_program", "record_program"].map((x) => python.globals.get(x));
  return {
    run: runProgram,
    record: (code, answers) => JSON.parse(recordProgram(recorder, code, JSON.stringify(answers))),
  };
})();

starting.then(
  (python) => self.postMessage({ type: "ready", asks: request("test") !== null }),
  (error) => self.postMessage({ type: "failed", message: String(error) }),
);

self.onmessage = async ({ data }) => {
  const python = await starting;
  written = 0;
  answers = data.answers;
  try {
    if (data.type === "trace") {
      const steps = python.record(data.code, data.answers ?? []);
      self.postMessage({ type: "done", id: data.id, ok: true, steps });
    } else {
      const ok = python.run(data.code, data.name);
      flush();
      self.postMessage({ type: "done", id: data.id, ok });
    }
  } catch (error) {
    flush();
    self.postMessage({ type: "write", stream: "error", text: String(error.message ?? error) });
    self.postMessage({ type: "done", id: data.id, ok: false });
  }
};
