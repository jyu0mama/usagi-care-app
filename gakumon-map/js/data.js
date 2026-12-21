const DataStore = (() => {
  const cache = {};

  async function load(name) {
    if (cache[name]) return cache[name];
    const res = await fetch(`./data/${name}.json`);
    cache[name] = await res.json();
    return cache[name];
  }

  async function getAll() {
    const [categories, domains, subfields, keywords, themes] = await Promise.all([
      load('categories'), load('domains'), load('subfields'), load('keywords'), load('themes')
    ]);
    return { categories, domains, subfields, keywords, themes };
  }

  async function getDomain(id) {
    const { domains } = await getAll();
    return domains.find(d => d.id === id) || null;
  }

  async function getSubfieldsByDomain(domainId) {
    const { subfields } = await getAll();
    return subfields.filter(s => s.domainId === domainId);
  }

  async function getKeyword(id) {
    const { keywords } = await getAll();
    return keywords.find(k => k.id === id) || null;
  }

  async function getKeywordsBySubfield(subfieldId) {
    const { keywords } = await getAll();
    return keywords.filter(k => {
      if (k.subfieldIds) return k.subfieldIds.includes(subfieldId);
      return k.subfieldId === subfieldId;
    });
  }

  async function getRelatedKeywords(ids) {
    if (!ids || !ids.length) return [];
    const { keywords } = await getAll();
    return keywords.filter(k => ids.includes(k.id));
  }

  async function getTheme(id) {
    const { themes } = await getAll();
    return themes.find(t => t.id === id) || null;
  }

  async function getFavDomains(ids) {
    const { domains } = await getAll();
    return domains.filter(d => ids.includes(d.id));
  }

  async function getFavKeywords(ids) {
    const { keywords } = await getAll();
    return keywords.filter(k => ids.includes(k.id));
  }

  async function getDomainForSubfield(subfieldId) {
    const { subfields, domains } = await getAll();
    const sf = subfields.find(s => s.id === subfieldId);
    if (!sf) return null;
    return domains.find(d => d.id === sf.domainId) || null;
  }

  async function getSubfieldById(id) {
    const { subfields } = await getAll();
    return subfields.find(s => s.id === id) || null;
  }

  async function getGlossary() {
    return load('glossary');
  }

  async function getTrendKeywords() {
    const { keywords } = await getAll();
    return keywords.filter(k => k.kind === 'trend');
  }

  async function search(query) {
    if (!query.trim()) return [];
    const { domains, subfields, keywords } = await getAll();
    const q = query.toLowerCase();
    const results = [];

    domains.forEach(d => {
      if (d.name.includes(q) || d.tagline.includes(q) || d.description.includes(q)) {
        results.push({ type: 'domain', item: d });
      }
    });
    subfields.forEach(s => {
      if (s.name.includes(q) || s.summary.includes(q)) {
        results.push({ type: 'subfield', item: s });
      }
    });
    keywords.forEach(k => {
      if (k.word.toLowerCase().includes(q) || k.desc.toLowerCase().includes(q)) {
        results.push({ type: 'keyword', item: k });
      }
    });
    return results;
  }

  return {
    getAll, getDomain, getSubfieldsByDomain, getKeyword, getKeywordsBySubfield,
    getRelatedKeywords, getTheme, getFavDomains, getFavKeywords,
    getDomainForSubfield, getSubfieldById, getTrendKeywords, search, getGlossary
  };
})();
