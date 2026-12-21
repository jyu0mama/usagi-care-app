const PREFIX = 'gakumon-map_';

const storage = {
  _get(key) {
    try { const v = localStorage.getItem(PREFIX + key); return v ? JSON.parse(v) : null; } catch { return null; }
  },
  _set(key, value) {
    try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch {}
  },

  getFavDomains() { return this._get('favDomains') || []; },
  toggleFavDomain(id) {
    const list = this.getFavDomains();
    const idx = list.indexOf(id);
    if (idx === -1) list.push(id); else list.splice(idx, 1);
    this._set('favDomains', list);
    return idx === -1;
  },
  isFavDomain(id) { return this.getFavDomains().includes(id); },

  getFavKeywords() { return this._get('favKeywords') || []; },
  toggleFavKeyword(id) {
    const list = this.getFavKeywords();
    const idx = list.indexOf(id);
    if (idx === -1) list.push(id); else list.splice(idx, 1);
    this._set('favKeywords', list);
    return idx === -1;
  },
  isFavKeyword(id) { return this.getFavKeywords().includes(id); },

  getDomainNote(id) { return (this._get('domainNotes') || {})[id] || ''; },
  setDomainNote(id, text) {
    const notes = this._get('domainNotes') || {};
    if (text.trim()) notes[id] = text; else delete notes[id];
    this._set('domainNotes', notes);
  },

  getKwNote(id) { return (this._get('kwNotes') || {})[id] || ''; },
  setKwNote(id, text) {
    const notes = this._get('kwNotes') || {};
    if (text.trim()) notes[id] = text; else delete notes[id];
    this._set('kwNotes', notes);
  },

  getNotebook() {
    return this._get('notebook') || { step1: '', step2: '', step3: '', step4: '', connections: '' };
  },
  setNotebook(data) { this._set('notebook', data); },

  getLearnedGlossary() { return this._get('learnedGlossary') || []; },
  toggleLearnedGlossary(id) {
    const list = this.getLearnedGlossary();
    const idx = list.indexOf(id);
    if (idx === -1) list.push(id); else list.splice(idx, 1);
    this._set('learnedGlossary', list);
    return idx === -1;
  },
  isLearnedGlossary(id) { return this.getLearnedGlossary().includes(id); }
};
