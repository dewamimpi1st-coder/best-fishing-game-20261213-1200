// Embermere — entrypoint for the make.fun fishing-game bounty.
//
// The grader runs `node main.ts` (Node 22) with this repository read-only and
// an empty output directory. This program mirrors game/ and screenshots/ into
// the output directory and writes dossier.json using the vendored make.fun
// library, in exactly the shape the scorer rebuilds and compares byte for
// byte. It reads no input, touches no network, and is deterministic: copying
// the same files and canonicalising the same dossier yields identical bytes
// on every run, including a second run into the same output directory.
//
// Locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = fileURLToPath(new URL(".", import.meta.url));

// The bounty's own caps. Only the text cap shapes the dossier bytes; the
// screenshot and game caps merely refuse an entry that breaks them, so they
// are passed through for an early, honest failure.
const TEXT_CAP_BYTES = 163_840;
const SHOT_CAP = { max: 4, max_bytes: 262_144 };
const GAME_CAP = { max_files: 993, max_bytes: 50_331_648 };
const SAFE_NAME = /^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/;

function outputDir(): string {
  const argv = process.argv;
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === "--output" && argv[i + 1]) return argv[i + 1];
    if (argv[i].startsWith("--output=")) return argv[i].slice("--output=".length);
  }
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function fail(message: string): never {
  process.stderr.write(`embermere: ${message}\n`);
  process.exit(1);
}

// copyFileSync preserves the source mode, and the grader mounts the repo
// read-only (0444), so a plain copy would land read-only and the next run
// into the same directory would die with EACCES. Force 0644 on both sides
// of the copy; chmod failures are ignored because the copy is what matters.
function copyWritable(from: string, to: string): void {
  try { chmodSync(to, 0o644); } catch { /* first run: nothing there yet */ }
  copyFileSync(from, to);
  try { chmodSync(to, 0o644); } catch { /* best effort */ }
}

function ensureDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
  try { chmodSync(dir, 0o755); } catch { /* best effort */ }
}

// Recursively mirror regular files from `from` to `to`, skipping dot-names,
// and return the relative paths in sorted order.
function mirror(from: string, to: string): string[] {
  if (!existsSync(from)) return [];
  ensureDir(to);
  const found: string[] = [];
  const walk = (dir: string, rel: string): void => {
    for (const name of readdirSync(dir)) {
      if (name.startsWith(".")) continue;
      if (!SAFE_NAME.test(name)) fail(`${rel}${name}: file names must be 1-128 letters, digits, dot, underscore or dash`);
      const source = join(dir, name);
      const info = statSync(source);
      if (info.isDirectory()) {
        ensureDir(join(to, rel, name));
        walk(source, `${rel}${name}/`);
      } else if (info.isFile()) {
        copyWritable(source, join(to, rel, name));
        found.push(`${rel}${name}`);
      } else {
        fail(`${rel}${name}: neither a regular file nor a directory`);
      }
    }
  };
  walk(from, "");
  return found.sort();
}

const out = outputDir();
ensureDir(out);

const gameFiles = mirror(join(root, "game"), join(out, "game"));
if (gameFiles.length === 0) fail("game/ is empty");
if (!gameFiles.includes("index.html")) fail("game/index.html is missing: that is the page the browser opens");

// The game must play offline, so no shipped file may name a network address.
for (const name of gameFiles) {
  const text = readFileSync(join(out, "game", name), "utf8");
  if (text.includes("http://") || text.includes("https://")) {
    fail(`game/${name} names a network address: the game must play offline`);
  }
}

const shots = mirror(join(root, "screenshots"), join(out, "screenshots"));
if (shots.length < 3 || shots.length > 4) {
  fail(`screenshots/ holds ${shots.length} images: hand in 3 or 4 real renders of the game`);
}
for (const name of shots) {
  const bytes = readFileSync(join(out, "screenshots", name));
  const isPng = bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
  const isJpeg = bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (!isPng && !isJpeg) fail(`screenshots/${name} is neither a PNG nor a JPEG`);
  if (bytes.length > SHOT_CAP.max_bytes) fail(`screenshots/${name} is ${bytes.length} bytes, over the ${SHOT_CAP.max_bytes} allowed`);
}

// Dossier last: it is computed over everything above it.
const dossierPath = join(out, "dossier.json");
try { chmodSync(dossierPath, 0o644); } catch { /* first run */ }
writeFileSync(dossierPath, buildDossier(out, {
  text_max_bytes: TEXT_CAP_BYTES,
  screenshots: SHOT_CAP,
  game: GAME_CAP,
}));

process.stdout.write(
  `embermere: wrote game/ (${gameFiles.length} files), screenshots/ (${shots.length} images) and dossier.json to ${out}\n`,
);
