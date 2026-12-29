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

const HARNESS = `
import linecache, sys, traceback

def run_program(source, name):
    with open(name, "w", encoding="utf-8") as file:
        file.write(source)
    linecache.clearcache()
    for stream in (sys.stdout, sys.stderr):
        stream.reconfigure(write_through=True)
    try:
        exec(compile(source, name, "exec"), {"__name__": "__main__"})
        return True
    except SystemExit:
        return True
    except BaseException as error:
        lines = traceback.format_exception(type(error), error, error.__traceback__.tb_next)
        sys.stderr.write("".join(lines))
        return False
`;

function answer() {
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

const send = (stream) => {
  const decoder = new TextDecoder();
  return {
    isatty: false,
    write(buffer) {
      written += buffer.length;
      const text = decoder.decode(buffer.slice(), { stream: true });
      if (written <= LIMIT) self.postMessage({ type: "write", stream, text });
      else if (written - buffer.length <= LIMIT) self.postMessage({ type: "flood" });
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
  python.FS.writeFile("recorder.py", await (await fetch("/recorder.py")).text());
  return python;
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
      python.globals.set("job", JSON.stringify([data.code, data.answers ?? []]));
      const steps = python.runPython(
        "import json, recorder\njson.dumps(recorder.record(*json.loads(job)))",
      );
      self.postMessage({ type: "done", id: data.id, ok: true, steps: JSON.parse(steps) });
    } else {
      const ok = python.globals.get("run_program")(data.code, data.name);
      self.postMessage({ type: "done", id: data.id, ok });
    }
  } catch (error) {
    self.postMessage({ type: "write", stream: "error", text: String(error.message ?? error) });
    self.postMessage({ type: "done", id: data.id, ok: false });
  }
};
