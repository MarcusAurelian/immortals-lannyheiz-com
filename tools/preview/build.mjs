import { createCipheriv, createHash, pbkdf2Sync, randomBytes } from "node:crypto";
import { copyFile, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const templates = fileURLToPath(new URL("./", import.meta.url));
const site = path.resolve(templates, "../..");
const destination = process.argv[2] && path.resolve(process.argv[2]);
const password = process.env.PAGES_PREVIEW_PASSWORD;
if (!destination || !password) throw new Error("An output directory and PAGES_PREVIEW_PASSWORD are required.");
if (destination === site || destination.startsWith(path.join(site, "kcal") + path.sep)) {
  throw new Error("The output must be separate from the site content.");
}
await mkdir(destination, { recursive: true });
if ((await readdir(destination)).length) throw new Error("Use an empty output directory.");

const salt = Buffer.from("6bd59ffd86c3e92e18c2721f39aa850a", "hex");
const iterations = 600_000;
const key = pbkdf2Sync(password, salt, iterations, 32, "sha256");
const access = path.join(destination, "preview-access");
const files = path.join(access, "files");
await mkdir(files, { recursive: true });

function encrypt(bytes, name) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  cipher.setAAD(Buffer.from(name));
  return Buffer.concat([iv, cipher.update(bytes), cipher.final(), cipher.getAuthTag()]);
}

const gate = await readFile(path.join(templates, "gate.html"));
const verifier = encrypt(Buffer.from("Private preview"), "preview-credential");
await writeFile(path.join(access, "unlock.json"), JSON.stringify({
  salt: salt.toString("base64"), iterations, verifier: verifier.toString("base64")
}));
await copyFile(path.join(templates, "login.js"), path.join(access, "login.js"));
await copyFile(path.join(templates, "worker.js"), path.join(destination, "preview-worker.js"));
await writeFile(path.join(access, "locked.html"), gate);
await writeFile(path.join(destination, "404.html"), gate);
await writeFile(path.join(destination, "robots.txt"), "User-agent: *\nDisallow: /\n");
await writeFile(path.join(destination, ".nojekyll"), "");
await copyFile(path.join(site, "CNAME"), path.join(destination, "CNAME"));

async function publishFile(relative) {
  const name = "/" + relative;
  const bytes = await readFile(path.join(site, relative));
  const filename = createHash("sha256").update(name).digest("hex") + ".bin";
  await writeFile(path.join(files, filename), encrypt(bytes, name));
  if (relative.endsWith(".html")) {
    const page = path.join(destination, relative);
    await mkdir(path.dirname(page), { recursive: true });
    await writeFile(page, gate);
  }
}

async function publishDirectory(relative) {
  for (const item of await readdir(path.join(site, relative), { withFileTypes: true })) {
    if (item.name.startsWith(".")) continue;
    const name = path.posix.join(relative, item.name);
    if (item.isDirectory()) await publishDirectory(name);
    else if (item.isFile()) await publishFile(name);
    else throw new Error("Unexpected non-regular site entry: " + name);
  }
}

await publishFile("index.html");
await publishDirectory("kcal");
key.fill(0);
console.log("Built the protected Pages artifact.");
