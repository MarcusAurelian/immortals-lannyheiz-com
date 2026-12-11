const access = new URL("/preview-access/", self.location.origin);
const encoder = new TextEncoder();
const sessionLength = 8 * 60 * 60 * 1000;
const noStore = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
const types = {
  html: "text/html; charset=utf-8", css: "text/css; charset=utf-8", js: "text/javascript; charset=utf-8",
  webp: "image/webp", jpg: "image/jpeg", jpeg: "image/jpeg", avif: "image/avif", png: "image/png",
  svg: "image/svg+xml", ico: "image/x-icon", woff2: "font/woff2", woff: "font/woff", txt: "text/plain; charset=utf-8"
};

self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));

let database;
function openDatabase() {
  if (!database) {
    database = new Promise((resolve, reject) => {
      const opening = indexedDB.open("private-preview", 1);
      opening.onupgradeneeded = () => opening.result.createObjectStore("access");
      opening.onsuccess = () => resolve(opening.result);
      opening.onerror = () => reject(opening.error);
    });
  }
  return database;
}

async function storedSession(mode, operation) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction("access", mode);
    const result = operation(transaction.objectStore("access"));
    transaction.oncomplete = () => resolve(result.result);
    transaction.onabort = transaction.onerror = () => reject(transaction.error);
  });
}

let current;
async function session() {
  current ??= storedSession("readonly", store => store.get("session")).catch(() => null);
  const record = await current;
  return record && record.expires > Date.now() ? record : null;
}

async function remember(record) {
  current = Promise.resolve(record);
  // Limited-storage browsers can still use the current worker session.
  await storedSession("readwrite", store => record ? store.put(record, "session") : store.delete("session")).catch(() => {});
}

function base64Bytes(value) {
  return Uint8Array.from(atob(value), char => char.charCodeAt(0));
}

function decrypt(key, bytes, name) {
  return crypto.subtle.decrypt({
    name: "AES-GCM", iv: bytes.subarray(0, 12), additionalData: encoder.encode(name)
  }, key, bytes.subarray(12));
}

async function unlock(password) {
  const response = await fetch(new URL("unlock.json", access), { cache: "no-store" });
  if (!response.ok) throw new Error("Credential settings unavailable");
  const settings = await response.json();
  const material = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveKey"]);
  const key = await crypto.subtle.deriveKey({
    name: "PBKDF2", salt: base64Bytes(settings.salt), iterations: settings.iterations, hash: "SHA-256"
  }, material, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
  try {
    await decrypt(key, base64Bytes(settings.verifier), "preview-credential");
  } catch {
    return "locked";
  }
  await remember({ key, expires: Date.now() + sessionLength });
  return "open";
}

self.addEventListener("message", event => {
  const port = event.ports[0];
  if (!port || !event.source || new URL(event.source.url).origin !== self.location.origin) return;
  event.waitUntil((async () => {
    try {
      if (event.data?.type === "unlock" && typeof event.data.password === "string") {
        port.postMessage(await unlock(event.data.password));
      } else {
        port.postMessage(await session() ? "open" : "locked");
      }
    } catch {
      port.postMessage("unavailable");
    }
  })());
});

function locked(request) {
  return request.mode === "navigate" ? fetch(new URL("locked.html", access), { cache: "no-store" })
    : new Response(null, { status: 401, headers: noStore });
}

async function serve(request, url) {
  const record = await session();
  if (!record) return locked(request);
  let name;
  try { name = decodeURIComponent(url.pathname); }
  catch { return new Response(null, { status: 400, headers: noStore }); }
  if (name.endsWith("/")) name += "index.html";
  else if (!name.split("/").pop().includes(".")) {
    url.pathname += "/";
    return Response.redirect(url, 302);
  }
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(name)));
  const identifier = Array.from(hash, byte => byte.toString(16).padStart(2, "0")).join("");
  const sealed = new URL("files/" + identifier + ".bin", access);
  const response = await fetch(sealed, { cache: "no-cache" });
  if (!response.ok) return new Response(null, { status: response.status, headers: noStore });
  let plaintext;
  try {
    plaintext = await decrypt(record.key, new Uint8Array(await response.arrayBuffer()), name);
  } catch {
    await remember(null);
    return locked(request);
  }
  const type = types[name.split(".").pop().toLowerCase()] || "application/octet-stream";
  return new Response(request.method === "HEAD" ? null : plaintext, {
    headers: { ...noStore, "Content-Type": type, "Content-Length": String(plaintext.byteLength) }
  });
}

self.addEventListener("fetch", event => {
  const { request } = event;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith(access.pathname) ||
      ["/preview-worker.js", "/robots.txt"].includes(url.pathname)) return;
  if (!["GET", "HEAD"].includes(request.method)) {
    event.respondWith(new Response(null, { status: 405, headers: noStore }));
    return;
  }
  event.respondWith(serve(request, url));
});
