// French pages. Each one names its copy file (`copyKey`); its address and
// whether it is published come from src/_plugins/french.js. A published page
// shadows its 302 in src/_redirects, which has no `!`.
const { TWINS, published } = require('../_plugins/french');

module.exports = {
  lang: 'fr',
  eleventyComputed: {
    permalink: data => (published(data.copyKey) ? TWINS[data.copyKey].fr : false),
    eleventyExcludeFromCollections: data => !published(data.copyKey),
  },
};
