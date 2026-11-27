// Page copy, kept apart from page design so it is easy to edit and translate.
//
//   copy/en/<page>.yml -> copy.en.<page>   the source, written by hand
//   copy/fr/<page>.yml -> copy.fr.<page>   French text only, made by
//                                          scripts/translate.mjs, then read
//                                          by a fluent reviewer
//
// A translation holds only the strings it translates. Everything else (photos,
// links, names) comes from the English file, so both languages keep the same
// design and photos. Each translation also carries a `_translation` block:
// `reviewed: true` publishes the page (see src/fr/fr.11tydata.js).
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

const DIR = path.join(__dirname, 'copy');
const SOURCE = 'en';

function read(dir) {
  if (!fs.existsSync(dir)) return {};
  return Object.fromEntries(fs.readdirSync(dir).sort()
    .filter(file => file.endsWith('.yml'))
    .map(file => [path.basename(file, '.yml'),
                  yaml.load(fs.readFileSync(path.join(dir, file), 'utf8')) || {}]));
}

// The source with a translation laid over it: objects by key, lists by index.
function overlay(base, over) {
  if (over === undefined || over === null) return base;
  if (Array.isArray(base)) return base.map((item, i) => overlay(item, (over || [])[i]));
  if (base && typeof base === 'object') {
    const out = { ...base };
    for (const key of Object.keys(over || {})) out[key] = overlay(base[key], over[key]);
    return out;
  }
  return over;
}

module.exports = function () {
  const source = read(path.join(DIR, SOURCE));
  const data = { [SOURCE]: source };
  for (const lang of fs.readdirSync(DIR).filter(d => d !== SOURCE)) {
    const pages = read(path.join(DIR, lang));
    data[lang] = Object.fromEntries(Object.entries(pages)
      .filter(([name]) => source[name])
      .map(([name, page]) => [name, overlay(source[name], page)]));
  }
  return data;
};
