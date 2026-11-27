// Drafts the French copy of a page from its English copy file:
// src/_data/copy/en/<page>.yml -> src/_data/copy/fr/<page>.yml.
//
// Only strings whose English changed since the last run are sent, so a
// reviewer's corrections to the rest survive. Any change sets
// `_translation.reviewed: false`, which keeps the French page off the site
// until a fluent reviewer has read it and set it back to true (AGENTS.md:
// machine translation is a draft).
//
// Through Sage.is AI-UI (the default), whose privacy filter applies to every call:
//   AI_UI_API_KEY=bw:ffpf-translate-ai-ui sage-secret run -- npm run translate -- about
// Straight to OpenRouter, asking providers not to keep the text:
//   OPENROUTER_API_KEY=bw:ffpf-translate-openrouter sage-secret run -- \
//     npm run translate -- about --via openrouter --model meta/muse-spark-1.3
//
// Options: page names (default: every page), --lang fr, --via ai-ui|openrouter,
// --model ID, --force (send every string again), --dry-run (show what would be
// sent; no network), --check (exit 1 when a translation is out of date).
// Node 18+; js-yaml is the only dependency.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import yaml from "js-yaml";
import { build, check, plan } from "./translate/lib.mjs";

const COPY = process.env.FFPF_COPY_DIR || new URL("../src/_data/copy/", import.meta.url).pathname;
const GLOSSARY = new URL("./translate/glossary.yml", import.meta.url).pathname;
const VIA = {
  "ai-ui": {
    url: () => (process.env.AI_UI_URL || "https://sage.startr.cloud").replace(/\/$/, "") + "/api/chat/completions",
    key: "AI_UI_API_KEY",
    model: "deepseek/deepseek-v4.1-flash-1017",
    extra: {},
  },
  openrouter: {
    url: () => "https://openrouter.ai/api/v1/chat/completions",
    key: "OPENROUTER_API_KEY",
    model: "deepseek/deepseek-v4.1-flash",
    extra: { provider: { data_collection: "deny" } },
  },
};
const LANGUAGE = { fr: "Canadian French, as written in Quebec" };

function args(argv) {
  const o = { pages: [], lang: "fr", via: "ai-ui", model: null, force: false, dry: false, check: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--lang") o.lang = argv[++i];
    else if (a === "--via") o.via = argv[++i];
    else if (a === "--model") o.model = argv[++i];
    else if (a === "--force") o.force = true;
    else if (a === "--dry-run") o.dry = true;
    else if (a === "--check") o.check = true;
    else if (a.startsWith("--")) throw new Error(`unknown option ${a}`);
    else o.pages.push(a);
  }
  if (!VIA[o.via]) throw new Error(`--via must be one of: ${Object.keys(VIA).join(", ")}`);
  if (!LANGUAGE[o.lang]) throw new Error(`no language rules for "${o.lang}"`);
  o.model ||= VIA[o.via].model;
  return o;
}

const load = file => (existsSync(file) ? yaml.load(readFileSync(file, "utf8")) || {} : null);

function prompt(lang, glossary) {
  const terms = Object.entries(glossary[lang] || {}).map(([en, out]) => `- "${en}" -> "${out}"`).join("\n");
  return [
    `You translate the website of a Montreal charity, the Freedom From Poverty Foundation, from English into ${LANGUAGE[lang]}.`,
    "You receive a JSON object of English strings. Answer with one JSON object with exactly the same keys, each value translated. Nothing else: no comments, no code fences.",
    "Rules:",
    "- Keep the meaning, the tone and the length. Add nothing and leave nothing out.",
    "- Keep Markdown as it is: paragraphs (blank lines), links, emphasis.",
    "- Keep every number, date and year. Write numbers the French way (250 000, 1 000).",
    "- Keep people's names and English proper names as they are, unless the list below gives a French name.",
    "- Follow the typography of the Office québécois de la langue française.",
    terms && `Use these names:\n${terms}`,
  ].filter(Boolean).join("\n");
}

async function ask(o, sent, glossary) {
  const via = VIA[o.via];
  const key = process.env[via.key];
  if (!key || key.startsWith("bw:")) throw new Error(`${via.key} is not set; run under sage-secret (see the top of this file)`);
  const body = {
    model: o.model,
    temperature: 0.2,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: prompt(o.lang, glossary) },
      { role: "user", content: JSON.stringify(Object.fromEntries(sent), null, 2) },
    ],
    ...via.extra,
  };
  const res = await fetch(via.url(), {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json", "user-agent": "ffpf-translate/1" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(240_000),
  });
  if (!res.ok) throw new Error(`${o.via}: HTTP ${res.status} ${(await res.text()).slice(0, 300)}`);
  const text = (await res.json()).choices?.[0]?.message?.content || "";
  try {
    return JSON.parse(text.replace(/^\s*```(?:json)?\s*|\s*```\s*$/g, ""));
  } catch {
    return null;
  }
}

async function translate(o, page, glossary) {
  const source = load(join(COPY, "en", `${page}.yml`));
  const target = join(COPY, o.lang, `${page}.yml`);
  const previous = load(target);
  const { todo, keep } = plan(source, previous, { force: o.force });
  const tag = `${o.lang}/${page}.yml`;

  if (!todo.length) return console.log(`${tag}: up to date`), true;
  if (o.check) return console.log(`${tag}: ${todo.length} string(s) out of date`), false;
  if (o.dry) {
    console.log(`${tag}: would send ${todo.length} string(s), keep ${keep.length}, via ${o.via} (${o.model})`);
    for (const [path, text] of todo) console.log(`  ${path}: ${text.slice(0, 80).replace(/\n/g, " ")}`);
    return true;
  }

  let answer = await ask(o, todo, glossary);
  let result = check(todo, answer);
  if (result.errors.length) {
    console.log(`${tag}: first answer failed (${result.errors.join("; ")}); asking again`);
    answer = await ask(o, todo, glossary);
    result = check(todo, answer);
  }
  if (result.errors.length) throw new Error(`${tag}: ${result.errors.join("; ")}`);

  const strings = new Map([...keep, ...todo.map(([path]) => [path, answer[path]])]);
  const out = build(source, strings, {
    from: "en",
    via: o.via,
    model: o.model,
    date: new Date().toISOString().slice(0, 10),
    reviewed: false,
    ...(result.notes.length && { check: result.notes }),
  });
  mkdirSync(join(COPY, o.lang), { recursive: true });
  writeFileSync(target, `# Machine-translated draft of en/${page}.yml (scripts/translate.mjs).\n` +
    `# Edit the French freely: the next run keeps it unless the English changes.\n` +
    `# A fluent reviewer reads the page, then sets _translation.reviewed: true\n` +
    `# and reviewed_by: "Name, date", which publishes it.\n` +
    yaml.dump(out, { lineWidth: -1, noRefs: true }));
  console.log(`${tag}: translated ${todo.length}, kept ${keep.length}; needs review`);
  for (const note of result.notes) console.log(`  ${note}`);
  return true;
}

async function main() {
  const o = args(process.argv.slice(2));
  const glossary = load(GLOSSARY) || {};
  const pages = o.pages.length ? o.pages
    : readdirSync(join(COPY, "en")).filter(f => f.endsWith(".yml")).map(f => basename(f, ".yml"));
  let ok = true;
  for (const page of pages) ok = (await translate(o, page, glossary)) && ok;
  if (!ok) process.exitCode = 1;
}

main().catch(err => {
  console.error(err.message);
  process.exitCode = 1;
});
