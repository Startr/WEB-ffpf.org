// The parts of scripts/translate.mjs that need no network: which strings in a
// page's copy file are text, which of them changed since the last translation,
// the checks a model's answer must pass, and the translation file itself.
import { createHash } from "node:crypto";

// Keys whose strings are never translated: photos, links, icons, people's names.
export const KEEP = new Set(["src", "href", "url", "video", "icon", "name", "id"]);
const LOOKS_FIXED = /^(https?:\/\/|\/|mailto:|tel:|#)|^[\w.+-]+@[\w-]+\.[\w.]+$/;

export const hash = text => createHash("sha256").update(text).digest("hex").slice(0, 12);

// Every translatable string as [path, text]; a path looks like "board.members.2.role".
// A string with no letters ("2018", "2009-2011") stays as it is.
export function leaves(node, path = [], key = null) {
  if (typeof node === "string") {
    if (!/\p{L}/u.test(node) || KEEP.has(key) || LOOKS_FIXED.test(node.trim())) return [];
    return [[path.join("."), node]];
  }
  if (Array.isArray(node)) return node.flatMap((item, i) => leaves(item, [...path, i], key));
  if (node && typeof node === "object") {
    return Object.entries(node)
      .filter(([k]) => !k.startsWith("_"))
      .flatMap(([k, v]) => leaves(v, [...path, k], k));
  }
  return [];
}

function get(node, path) {
  return path.split(".").reduce((n, k) => (n == null ? undefined : n[k]), node);
}

function set(node, path, value) {
  const keys = path.split(".");
  let n = node;
  keys.forEach((k, i) => {
    if (i === keys.length - 1) { n[k] = value; return; }
    if (n[k] == null) n[k] = /^\d+$/.test(keys[i + 1]) ? [] : {};
    n = n[k];
  });
}

// What to send: strings that are new, or whose English changed since they were
// translated, or that the translation lacks. Everything else keeps its French,
// so a reviewer's corrections survive the next run.
export function plan(source, previous, { force = false } = {}) {
  const done = previous?._translation?.source_hashes || {};
  const todo = [], keep = [];
  for (const [path, text] of leaves(source)) {
    const have = get(previous, path);
    if (!force && done[path] === hash(text) && typeof have === "string" && have.trim()) keep.push([path, have]);
    else todo.push([path, text]);
  }
  return { todo, keep };
}

// Numbers must survive, whatever the separators: "250,000" and "250 000" agree.
const numbers = text => (text.replace(/(\d)[\s,.  ](?=\d{3}\b)/g, "$1").match(/\d+/g) || []).sort();
const links = text => (text.match(/\]\([^)]*\)|https?:\/\/\S+/g) || []).sort();
const paragraphs = text => text.trim().split(/\n\s*\n/).length;

// Problems that reject an answer, and notes for the reviewer. A number that
// changes is a note, not a rejection: "5:00 PM" rightly becomes "17 h".
export function check(sent, answer) {
  const errors = [], notes = [];
  if (!answer || typeof answer !== "object" || Array.isArray(answer)) return { errors: ["the answer is not a JSON object"], notes };
  for (const [path, text] of sent) {
    const out = answer[path];
    if (typeof out !== "string" || !out.trim()) { errors.push(`${path}: missing`); continue; }
    if (links(text).join() !== links(out).join()) errors.push(`${path}: links differ`);
    if (paragraphs(text) !== paragraphs(out)) errors.push(`${path}: ${paragraphs(text)} paragraphs became ${paragraphs(out)}`);
    if (numbers(text).join() !== numbers(out).join()) notes.push(`${path}: check the numbers (${numbers(text).join(" ")} became ${numbers(out).join(" ")})`);
  }
  const extra = Object.keys(answer).filter(k => !sent.some(([p]) => p === k));
  if (extra.length) errors.push(`unexpected keys: ${extra.join(", ")}`);
  return { errors, notes };
}

// The translation file: French strings only, in the English file's shape, and a
// `_translation` block. Lists keep their positions, so an item with nothing to
// translate stays as an empty entry.
export function build(source, strings, meta) {
  const out = {};
  for (const [path] of leaves(source)) {
    if (strings.has(path)) set(out, path, strings.get(path));
  }
  const fill = n => {
    if (Array.isArray(n)) for (let i = 0; i < n.length; i++) n[i] = n[i] === undefined ? {} : fill(n[i]);
    else if (n && typeof n === "object") for (const k of Object.keys(n)) fill(n[k]);
    return n;
  };
  fill(out);
  out._translation = {
    ...meta,
    source_hashes: Object.fromEntries(leaves(source).map(([path, text]) => [path, hash(text)])),
  };
  return out;
}

// True when every string in the source has a current translation.
export function current(source, previous) {
  return plan(source, previous).todo.length === 0;
}
