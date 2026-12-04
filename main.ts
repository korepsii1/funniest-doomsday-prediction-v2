// Doomsday v2 — carries one doomsday prediction from entry.txt to the
// grader's output folder, and does nothing else.
//
// The grader runs `node /bot/main.ts` from `/` with a read-only checkout,
// so this file finds everything from its own script path (or the
// MAKEFUN_BOT_DIR / MAKEFUN_OUTPUT_DIR overrides) and never trusts the
// working directory. It validates the prediction against the bounty gate
// (UTF-8, 1-200 characters, exactly one non-blank line) before writing.
// No network, no other files, no side effects.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 200;
const DEFAULT_TARGET = "/output";

function abort(message: string): never {
  process.stderr.write(`doomsday-v2: ${message}\n`);
  process.exit(1);
}

function scriptRoot(): string {
  return resolve(dirname(fileURLToPath(import.meta.url)));
}

function sourceRoot(): string {
  const override = process.env.MAKEFUN_BOT_DIR;
  if (override !== undefined && override !== "") return resolve(override);
  return scriptRoot();
}

function targetRoot(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  if (override !== undefined && override !== "") return resolve(override);
  return DEFAULT_TARGET;
}

function readPrediction(): string {
  const file = join(sourceRoot(), "entry.txt");
  let raw: string;
  try {
    raw = readFileSync(file, "utf8");
  } catch {
    abort(`cannot read ${file}`);
  }
  const line = raw!.replace(/^\uFEFF/, "").replace(/(\r\n|\r)/g, "\n").replace(/\n$/, "");
  if (line.length < 1 || line.length > MAX_CHARS) {
    abort(`gate failed: prediction is ${line.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    abort("gate failed: prediction must be exactly one non-blank line");
  }
  return line;
}

function emitPrediction(line: string): string {
  const target = join(targetRoot(), "entry.txt");
  try {
    mkdirSync(targetRoot(), { recursive: true });
    writeFileSync(target, `${line}\n`, "utf8");
  } catch {
    abort(`cannot write ${target}`);
  }
  return target;
}

function confirmEmitted(target: string, line: string): void {
  let back: string;
  try {
    back = readFileSync(target, "utf8");
  } catch {
    abort(`cannot read ${target} back`);
  }
  if (back !== `${line}\n`) {
    abort("gate failed: written output differs from the entry prediction");
  }
}

const prediction = readPrediction();
const target = emitPrediction(prediction);
confirmEmitted(target, prediction);
process.stdout.write(`doomsday-v2: wrote ${prediction.length} chars to ${target}\n`);
