// Passes typed answers from the page to a program that is waiting for one.
// The program (py-worker.js) asks with a request that pauses it. The page sends the
// answer with a second request. This works in every modern browser and, unlike shared
// memory, does not stop the site from showing videos hosted elsewhere.
const answers = new Map(); // id -> text that arrived before it was asked for
const waiting = new Map(); // id -> function that delivers the text
const PAUSE = 20_000; // answer "nothing yet" now and then, so browsers keep this file alive

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
self.addEventListener("message", (event) => event.waitUntil(self.clients.claim()));

const respond = (body, status = 200) =>
  new Response(body, { status, headers: { "X-Input": "1", "Cache-Control": "no-store" } });

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith("/__input/")) return;
  const id = url.searchParams.get("id");
  if (url.pathname === "/__input/test") event.respondWith(respond("ok"));
  else if (url.pathname === "/__input/answer") event.respondWith(save(id, event.request));
  else event.respondWith(ask(id));
});

async function save(id, request) {
  const text = await request.text();
  const deliver = waiting.get(id);
  if (deliver) deliver(text);
  else answers.set(id, text);
  return respond("ok");
}

function ask(id) {
  if (answers.has(id)) {
    const text = answers.get(id);
    answers.delete(id);
    return respond(text);
  }
  return new Promise((done) => {
    const finish = (response) => {
      clearTimeout(timer);
      waiting.delete(id);
      done(response);
    };
    const timer = setTimeout(() => finish(respond(null, 204)), PAUSE);
    waiting.set(id, (text) => finish(respond(text)));
  });
}
