// Generates a unique image for every service category, every service page and the About page
// with the OpenAI Images API, saves them under public/images/, and lists them in
// src/data/image-manifest.json (the site falls back to the original photos for anything missing).
//
//   npm run images                    generate everything that is missing
//   npm run images -- --dry           list what would be generated, with prompts, without calling the API
//   npm run images -- --only=websites only keys containing "websites"
//   npm run images -- --force         regenerate even if the file already exists
//   npm run images -- --sync          rebuild the manifest from files on disk (e.g. images you added by hand)
//
// Needs the OpenAI key in .env as OPENAI_API_KEY (or `openai`). The project's .env is read first,
// then the .env in the folder above it. Never commit .env. Optional in .env:
//   IMAGE_MODEL=gpt-image-2     IMAGE_QUALITY=medium (low | medium | high)     IMAGE_CONCURRENCY=3
import dotenv from "dotenv";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
for (const envFile of [path.join(root, ".env"), path.join(root, "..", ".env")]) dotenv.config({ path: envFile });
const API_KEY = process.env.OPENAI_API_KEY || process.env.openai || process.env.OPENAI;
const publicDir = path.join(root, "public");
const imagesDir = path.join(publicDir, "images");
const manifestPath = path.join(root, "src", "data", "image-manifest.json");
const catalogDir = path.join(root, "src", "data", "catalog");

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const opt = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split("=").slice(1).join("=");

const MODEL = process.env.IMAGE_MODEL || "gpt-image-2";
const QUALITY = process.env.IMAGE_QUALITY || "medium";
const CONCURRENCY = Math.max(1, Number(process.env.IMAGE_CONCURRENCY) || 3);
const IS_DALLE = MODEL.startsWith("dall-e");
const EXT = IS_DALLE ? "png" : "webp";

// One shared style keeps every image consistent with the white, glass-accented site theme.
const STYLE =
  "Premium editorial product photograph for a modern digital agency website. Bright, airy, predominantly white scene " +
  "with soft natural daylight, subtle frosted-glass and translucent acrylic surfaces, gentle reflections and soft shadows, " +
  "small accents of violet and cyan light. Clean minimal composition with generous negative space, shallow depth of field, " +
  "photorealistic, high detail. No text, no letters, no logos, no watermarks, no people's faces.";

const CATEGORY_PROMPTS = {
  "ai-web": "A large curved monitor on a white desk showing a web application with an assistant side panel, translucent glass cards with abstract code shapes floating above the desk",
  websites: "A laptop, a tablet and a phone standing together on a white surface, each showing the same clean responsive website layout",
  "website-redesign": "Two tablets side by side on a white table, the left showing an old cluttered web page in dull tones, the right showing a clean modern version, colour swatches between them",
  "web-apps-dashboards": "A wide monitor showing an analytics dashboard with line charts, bar charts and data tables, a glass tablet beside it showing a mobile view of the same dashboard",
  "ai-chatbots-assistants": "A smartphone standing upright on a white surface showing a chat conversation with message bubbles, a softly glowing translucent speech-bubble sculpture beside it",
  "ai-agents-voice-agents": "A white smart speaker and a phone showing a voice waveform on a white desk, with a small paper calendar card and a wireless headset",
  "ai-ml": "An abstract translucent glass sculpture of connected nodes like a neural network on a white plinth, a laptop showing training curves softly blurred behind it",
  "ai-tools-automation": "Translucent glass blocks connected by thin glowing lines like a workflow diagram, arranged on a white table next to a closed laptop",
};

const SITE_PROMPTS = {
  about: "A bright modern design studio with white desks and large windows, monitors showing website layouts and code, green plants, empty chairs, no people",
};

async function loadJobs() {
  const jobs = [];
  for (const [slug, prompt] of Object.entries(CATEGORY_PROMPTS)) {
    jobs.push({ key: `categories/${slug}`, file: `categories/${slug}.${EXT}`, prompt });
  }
  const files = (await fs.readdir(catalogDir)).filter((f) => f.endsWith(".js"));
  for (const f of files) {
    const cat = f.replace(/\.js$/, "");
    const mod = await import(pathToFileURL(path.join(catalogDir, f)).href);
    for (const sub of mod.default.subs) {
      jobs.push({ key: `services/${cat}/${sub.slug}`, file: `services/${cat}/${sub.slug}.${EXT}`, prompt: sub.imagePrompt });
    }
  }
  for (const [name, prompt] of Object.entries(SITE_PROMPTS)) {
    jobs.push({ key: `site/${name}`, file: `site/${name}.${EXT}`, prompt });
  }
  return jobs;
}

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function readManifest() {
  try {
    return JSON.parse(await fs.readFile(manifestPath, "utf8"));
  } catch {
    return {};
  }
}

let writeChain = Promise.resolve();
function saveManifest(manifest) {
  const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
  writeChain = writeChain.then(() => fs.writeFile(manifestPath, JSON.stringify(sorted, null, 2) + "\n"));
  return writeChain;
}

async function generate(prompt) {
  const body = IS_DALLE
    ? { model: MODEL, prompt: `${prompt}. ${STYLE}`, size: "1792x1024", quality: QUALITY === "high" ? "hd" : "standard", response_format: "b64_json", n: 1 }
    : { model: MODEL, prompt: `${prompt}. ${STYLE}`, size: "1536x1024", quality: QUALITY, output_format: "webp", output_compression: 82, n: 1 };

  for (let attempt = 1; attempt <= 4; attempt++) {
    const res = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${API_KEY}` },
      body: JSON.stringify(body),
    });
    if (res.ok) {
      const json = await res.json();
      const b64 = json?.data?.[0]?.b64_json;
      if (!b64) throw new Error("The API response had no image data.");
      return Buffer.from(b64, "base64");
    }
    const text = (await res.text()).slice(0, 400);
    const retryable = res.status === 429 || res.status >= 500;
    if (!retryable || attempt === 4) throw new Error(`OpenAI ${res.status}: ${text}`);
    const wait = 2000 * attempt * attempt;
    console.warn(`  retrying in ${wait / 1000}s (${res.status})`);
    await new Promise((r) => setTimeout(r, wait));
  }
  throw new Error("unreachable");
}

async function sync(jobs) {
  const manifest = {};
  for (const job of jobs) {
    for (const ext of ["webp", "png", "jpg", "jpeg"]) {
      const rel = job.file.replace(/\.\w+$/, `.${ext}`);
      if (await exists(path.join(imagesDir, rel))) {
        manifest[job.key] = `/images/${rel}`;
        break;
      }
    }
  }
  await saveManifest(manifest);
  console.log(`Manifest rebuilt: ${Object.keys(manifest).length} of ${jobs.length} images found.`);
}

async function main() {
  let jobs = await loadJobs();
  const only = opt("only");
  if (only) jobs = jobs.filter((j) => j.key.includes(only));

  if (flag("sync")) return sync(await loadJobs());

  const manifest = await readManifest();
  const todo = [];
  for (const job of jobs) {
    const abs = path.join(imagesDir, job.file);
    if (!flag("force") && (await exists(abs))) {
      manifest[job.key] = `/images/${job.file}`;
      continue;
    }
    todo.push(job);
  }

  if (flag("dry")) {
    for (const j of todo) console.log(`${j.key}\n  ${j.prompt}\n`);
    console.log(`${todo.length} image(s) would be generated with ${MODEL} (${QUALITY}). ${jobs.length - todo.length} already exist.`);
    return;
  }

  if (!API_KEY) {
    console.error("OPENAI_API_KEY is missing. Add it to .env (see .env.example), then run npm run images again.");
    process.exit(1);
  }

  console.log(`Generating ${todo.length} image(s) with ${MODEL} (${QUALITY}), ${CONCURRENCY} at a time...`);
  await saveManifest(manifest);
  let done = 0;
  const failed = [];
  const queue = [...todo];

  async function worker() {
    while (queue.length) {
      const job = queue.shift();
      try {
        const buf = await generate(job.prompt);
        const abs = path.join(imagesDir, job.file);
        await fs.mkdir(path.dirname(abs), { recursive: true });
        await fs.writeFile(abs, buf);
        manifest[job.key] = `/images/${job.file}`;
        await saveManifest(manifest);
        done++;
        console.log(`  [${done}/${todo.length}] ${job.key} (${Math.round(buf.length / 1024)} KB)`);
      } catch (e) {
        failed.push(job.key);
        console.error(`  failed: ${job.key}: ${e.message}`);
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, todo.length) }, worker));
  await writeChain;
  console.log(`\nDone: ${done} generated, ${failed.length} failed.`);
  if (failed.length) {
    console.log(`Run "npm run images" again to retry: ${failed.join(", ")}`);
    process.exitCode = 1;
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
