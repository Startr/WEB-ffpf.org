// The French twins of the English pages, and which of them are published.
//
// A French page is published only once a fluent reviewer has read it: its
// file in src/_data/copy/fr/ must say `_translation.reviewed: true`
// (AGENTS.md: machine translation is a draft). FFPF_DRAFTS=1 builds the
// drafts too, for a local look; never set it on Netlify.
//
// Used by src/fr/fr.11tydata.js (each page's address) and by the `twin`
// filter (menu links and the language switch follow the reader's language).
const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

// copy key -> the English page and its French twin. The French addresses are
// the old site's, so old links land on the new pages.
const TWINS = {
  home: { en: '/', fr: '/fr/' },
  about: { en: '/about-us/', fr: '/fr/a-propos/' },
  mission: { en: '/mission/', fr: '/fr/mission/' },
  'get-involved': { en: '/get-involved/', fr: '/fr/simpliquer/' },
  contact: { en: '/contact/', fr: '/fr/nous-joindre/' },
};

const COPY = path.join(__dirname, '..', '_data', 'copy', 'fr');
const drafts = Boolean(process.env.FFPF_DRAFTS);

function published(key) {
  const file = path.join(COPY, `${key}.yml`);
  if (!TWINS[key] || !fs.existsSync(file)) return false;
  const t = (yaml.load(fs.readFileSync(file, 'utf8')) || {})._translation;
  return Boolean(t && (t.reviewed === true || drafts));
}

// "/about-us#vision" -> "/about-us/"
const pagePath = href => {
  const p = href.split(/[?#]/)[0];
  return p.endsWith('/') ? p : `${p}/`;
};

// The address to link to in `lang`: an English page's published French twin,
// or the address as it is.
function twin(href, lang) {
  if (lang !== 'fr' || typeof href !== 'string' || !href.startsWith('/')) return href;
  const key = Object.keys(TWINS).find(k => TWINS[k].en === pagePath(href));
  if (!key || !published(key)) return href;
  const rest = href.slice(href.split(/[?#]/)[0].length);
  return TWINS[key].fr + rest;
}

// The published twin of the page at `url` in `lang`, or "" when there is none.
function twinOf(url, lang) {
  const from = lang === 'fr' ? 'en' : 'fr';
  const key = Object.keys(TWINS).find(k => TWINS[k][from] === pagePath(url || ''));
  return key && published(key) ? TWINS[key][lang] : '';
}

module.exports = { TWINS, published, twin, twinOf };
