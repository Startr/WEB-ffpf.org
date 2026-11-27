// node --test scripts/translate/   (npm run translate:test)
import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { execFile } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import yaml from "js-yaml";
import { build, check, leaves, plan } from "./lib.mjs";

const SOURCE = {
  title: "OUR STORY",
  history: { photos: [{ src: "/a.webp" }, { src: "/b.webp", alt: "A school" }], body: "One.\n\nTwo, since 1993.\n" },
  partners: [{ logo: { src: "/l.webp", href: "http://jamkhed.org" }, body: "Over 250,000 patients." }],
  board: [{ name: ["DR. S.", "DWIVEDI"], photo: "/s.webp", role: "President" }],
  _note: "never sent",
};

test("leaves: text only, never photos, links or names", () => {
  assert.deepEqual(leaves(SOURCE).map(([p]) => p), [
    "title", "history.photos.1.alt", "history.body", "partners.0.body", "board.0.role",
  ]);
});

test("check: rejects lost text, links or paragraphs; flags changed numbers", () => {
  const sent = [["a", "Over 250,000 patients since 1993."]];
  assert.deepEqual(check(sent, { a: "Plus de 250 000 patients depuis 1993." }), { errors: [], notes: [] });
  assert.match(check(sent, { a: "Plus de 25 000 patients depuis 1993." }).notes[0], /check the numbers/);
  assert.match(check(sent, {}).errors[0], /missing/);
  assert.match(check(sent, { a: "x 250000 1993", b: "y" }).errors[0], /unexpected keys: b/);
  assert.match(check([["p", "One.\n\nTwo."]], { p: "Un. Deux." }).errors[0], /paragraphs/);
  assert.match(check([["l", "See [us](/about-us/)."]], { l: "Voir [nous](/fr/)." }).errors[0], /links differ/);
  assert.deepEqual(check(sent, null).errors, ["the answer is not a JSON object"]);
});

test("plan and build: only changed English is sent; corrections survive", () => {
  const first = plan(SOURCE, null);
  assert.equal(first.todo.length, 5);
  const fr = build(SOURCE, new Map(first.todo.map(([p, t]) => [p, `FR ${t}`])), { reviewed: false });
  assert.deepEqual(fr.history.photos[0], {}, "a list keeps its positions");
  assert.equal(fr.board[0].name, undefined, "names are never copied");
  assert.equal(fr.partners[0].logo, undefined, "nor are links");

  fr.board[0].role = "Président";                         // a reviewer's correction
  const changed = structuredClone(SOURCE);
  changed.title = "OUR HISTORY";
  const next = plan(changed, fr);
  assert.deepEqual(next.todo.map(([p]) => p), ["title"]);
  assert.ok(next.keep.some(([p, t]) => p === "board.0.role" && t === "Président"));
});

// The whole command against a stand-in for AI-UI's chat completions endpoint.
test("translate.mjs: writes a draft, then sends only what changed", async () => {
  const calls = [];
  const server = createServer((req, res) => {
    let body = "";
    req.on("data", c => (body += c));
    req.on("end", () => {
      const sent = JSON.parse(JSON.parse(body).messages[1].content);
      calls.push({ auth: req.headers.authorization, keys: Object.keys(sent) });
      const out = Object.fromEntries(Object.entries(sent).map(([k, v]) => [k, `FR ${v}`]));
      res.setHeader("content-type", "application/json");
      res.end(JSON.stringify({ choices: [{ message: { content: JSON.stringify(out) } }] }));
    });
  });
  await new Promise(r => server.listen(0, "127.0.0.1", r));
  const dir = mkdtempSync(join(tmpdir(), "ffpf-copy-"));
  mkdirSync(join(dir, "en"));
  writeFileSync(join(dir, "en", "about.yml"), yaml.dump(SOURCE));
  const run = (...args) => promisify(execFile)(process.execPath, [new URL("../translate.mjs", import.meta.url).pathname, "about", ...args], {
    env: { ...process.env, FFPF_COPY_DIR: dir, AI_UI_URL: `http://127.0.0.1:${server.address().port}`, AI_UI_API_KEY: "sk-test" },
  });
  try {
    assert.match((await run()).stdout, /translated 5, kept 0; needs review/);
    const fr = yaml.load(readFileSync(join(dir, "fr", "about.yml"), "utf8"));
    assert.equal(fr.title, "FR OUR STORY");
    assert.equal(fr._translation.reviewed, false);
    assert.equal(calls[0].auth, "Bearer sk-test");

    assert.match((await run()).stdout, /up to date/);
    assert.equal(calls.length, 1, "nothing is sent when nothing changed");

    const changed = { ...SOURCE, title: "OUR HISTORY" };
    writeFileSync(join(dir, "en", "about.yml"), yaml.dump(changed));
    await assert.rejects(run("--check"), "--check fails on a stale translation");
    assert.match((await run()).stdout, /translated 1, kept 4/);
    assert.deepEqual(calls[1].keys, ["title"]);
  } finally {
    server.close();
  }
});
