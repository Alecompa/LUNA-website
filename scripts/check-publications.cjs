const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
const resolve = Module._resolveFilename;
Module._resolveFilename = function (name, parent, ...args) {
  return resolve.call(this, name.startsWith('@/') ? path.join(root, name.slice(2)) : name, parent, ...args);
};
require.extensions['.ts'] = (module, filename) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
    fileName: filename,
  });
  module._compile(outputText, filename);
};
const verified = require('../content/publications-verified.json');
const { publications, authorList } = require('../lib/publications.ts');
const { abstractNotationHtml } = require('../lib/format.ts');
assert.equal(abstractNotationHtml('Li6(p,γ)Be7; O18(p,α)15N; 13C(alpha,n)16O'),
  '<sup>6</sup>Li(p,γ)<sup>7</sup>Be; <sup>18</sup>O(p,α)<sup>15</sup>N; <sup>13</sup>C(α,n)<sup>16</sup>O');
assert.equal(abstractNotationHtml('<sup>13</sup>C(α,n)<sup>16</sup>O in D<sub>2</sub> at 400 keV and 2 MK'),
  '<sup>13</sup>C(α,n)<sup>16</sup>O in D<sub>2</sub> at 400 keV and 2 MK');
const addedAbstracts = require('../content/publication-abstracts.json');
for (const [doi, record] of Object.entries(addedAbstracts)) {
  const paper = publications.find(p => p.doi.toLowerCase() === doi);
  assert(paper?.abstract, `${doi}: imported abstract must appear on its own paper`);
  assert.equal(paper.abstract.url, record.url);
  assert.equal(paper.abstract.licenseUrl, record.licenseUrl);
  assert(!/<\/?(?:\w+:|math\b|jats\b)/.test(paper.abstract.html), `${doi}: unconverted publisher markup`);
  assert(record.abstract && (record.userProvided || record.license && record.licenseEvidenceUrl), `${doi}: retain source text and reuse evidence`);
  if (record.userProvided) {
    assert(record.originalText, `${doi}: retain the supplied abstract`);
    if (doi === '10.1051/0004-6361/201629624') {
      assert.equal((paper.abstract.html.match(/<p(?:\s[^>]*)?>/g) || []).length, 5, `${doi}: preserve structured abstract paragraphs`);
    }
    assert(!/&#x|\\~|\*/.test(paper.abstract.html), `${doi}: decode pasted formatting`);
  }
}
assert.equal(publications.length, Object.keys(verified).length, 'Every listed paper needs a checked reference');
assert.equal(new Set(publications.map(p => p.doi.toLowerCase())).size, publications.length, 'An erratum needs its own DOI');
const keys = new Set();
let authors = 0;
for (const paper of publications) {
  const record = verified[paper.slug];
  assert(record, paper.slug);
  assert.match(record.doi, /^10\.\d{4,9}\/\S+$/);
  assert.equal(record.source.toLowerCase(), `https://api.crossref.org/works/${record.doi}`.toLowerCase());
  assert(record.checkedAt && record.publisherUrl && record.volume && record.pages && record.authors.length, paper.slug);
  const names = record.authors.map(a => `${a.given} ${a.family}`);
  assert.equal(new Set(names).size, names.length, `${paper.slug}: duplicate author`);
  assert.deepEqual(authorList(paper.authors), names, `${paper.slug}: names or order changed`);
  assert.equal(paper.lunaCollaboration, record.collaboration === 'LUNA', `${paper.slug}: incorrect collaboration label`);
  assert.equal(paper.bibtex.includes('collaboration = "LUNA"'), paper.lunaCollaboration, `${paper.slug}: BibTeX collaboration differs from page`);
  if (record.collaborationSource) assert(record.collaborationNote, `${paper.slug}: missing collaboration evidence`);
  assert.equal(paper.year, record.year);
  assert.equal(paper.href, `https://doi.org/${record.doi}`);
  assert.equal(paper.doi, record.doi);
  assert(paper.journal.includes(record.volume) && paper.journal.includes(record.pages.replace(/-/g, '–')), paper.slug);
  assert(!/accepted|002800|Della Vedova/i.test(paper.journal + paper.authors), paper.slug);
  const bibAuthors = paper.bibtex.match(/author = "([^"]*)"/)[1].split(' and ');
  assert.deepEqual(bibAuthors, record.authors.map(a => `{${a.family}}, ${a.given}`), `${paper.slug}: incomplete BibTeX authors`);
  assert(paper.bibtex.includes(`doi = "${record.doi}"`), paper.slug);
  assert(paper.bibtex.includes(`volume = "${record.volume}"`), paper.slug);
  const key = paper.bibtex.match(/^@\w+\{([^,]+)/)[1];
  assert(!keys.has(key), `${paper.slug}: duplicate citation key`);
  keys.add(key);
  if (paper.title.startsWith('Erratum:')) {
    assert.equal(paper.doi.toLowerCase(), '10.1103/physrevlett.120.239901');
    assert.equal(paper.abstract, undefined, 'The erratum must not display the original abstract');
    assert.equal(paper.arxiv, undefined, 'The erratum must not link to the original preprint');
  }
  authors += names.length;
}
const editorsCase = publications.find(p => p.doi === '10.1063/1.2939316');
assert.equal(authorList(editorsCase.authors).length, 30, 'Volume editors must not become paper authors');
const piatti = publications.find(p => p.doi.endsWith('s10050-022-00827-2'));
assert.equal(authorList(piatti.authors).length, 47, 'Surname-first archive names must not be split into extra authors');
assert(publications.find(p => p.doi === '10.1140/epja/s10050-020-00149-1').lunaCollaboration, 'Publisher collaboration credit must be retained');
assert(!publications.find(p => p.doi === '10.1103/physrevc.110.l032801').lunaCollaboration, 'A mention in the abstract is not a group-author credit');
assert(!publications.find(p => p.doi === '10.1038/s41586-020-2878-4').lunaCollaboration, 'Collaboration membership does not establish a group-author credit');
console.log(`Publication checks passed: ${publications.length} unique DOI records, ${authors} author entries, matching page/BibTeX authors and references.`);
