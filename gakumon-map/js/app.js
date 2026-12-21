const App = (() => {
  const root = document.getElementById('app');
  const navItems = document.querySelectorAll('.nav-item');

  const KW_KIND = {
    concept: { label: '専門用語',     bg: '#EEF0FB', border: '#3A50CC', cls: 'kw-concept' },
    trend:   { label: '研究のトレンド', bg: '#E6F5F0', border: '#1A8A6C', cls: 'kw-trend' },
    social:  { label: '社会の動き',   bg: '#FFF6E8', border: '#CC8800', cls: 'kw-social' }
  };

  const THEME_ICONS = {
    T01: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="6" width="16" height="14" rx="3"/><circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/><line x1="9" y1="16" x2="15" y2="16"/><line x1="12" y1="6" x2="12" y2="3"/><circle cx="12" cy="2.5" r="1"/><line x1="4" y1="11" x2="1" y2="11"/><line x1="20" y1="11" x2="23" y2="11"/></svg>`,
    T02: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="11" r="8"/><line x1="4" y1="11" x2="20" y2="11"/><path d="M9 4q2 4 0 7"/><path d="M15 4q-2 4 0 7"/><path d="M3 20q4-3 8 0t8 0"/></svg>`,
    T03: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="22" x2="12" y2="11"/><path d="M12 16c0-5-6-7-6-7 0 5 4 7 6 7"/><path d="M12 13c0-4 6-6 6-6 0 4-4 6-6 6"/><line x1="8" y1="22" x2="16" y2="22"/></svg>`,
    T04: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="3" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="6" x2="5" y2="11"/><line x1="12" y1="6" x2="19" y2="11"/><path d="M2 11a3 3 0 0 1 6 0z"/><path d="M16 11a3 3 0 0 1 6 0z"/></svg>`,
    T05: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12c3-4 10-4 14 0"/><path d="M5 12c3 4 10 4 14 0"/><path d="M19 9l4 3-4 3"/><circle cx="9" cy="12" r="1"/><path d="M2 19q5-3 10 0t10 0"/></svg>`,
    T06: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20v-8l5-5 5 5v8"/><line x1="2" y1="20" x2="12" y2="20"/><path d="M13 20v-5l4.5-4.5L22 15v5"/><line x1="13" y1="20" x2="22" y2="20"/></svg>`,
    T07: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3c0 5 6 5 6 10s-6 5-6 10"/><path d="M15 3c0 5-6 5-6 10s6 5 6 10"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="18" x2="15" y2="18"/></svg>`,
    T08: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="6" r="3"/><path d="M5 22v-9a4 4 0 0 1 8 0"/><line x1="17" y1="11" x2="17" y2="19"/><line x1="13" y1="15" x2="21" y2="15"/></svg>`,
    T09: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="12" r="5"/><line x1="11" y1="3" x2="11" y2="7"/><line x1="11" y1="17" x2="11" y2="21"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="16" y1="12" x2="20" y2="12"/><line x1="4.5" y1="5" x2="7.1" y2="7.5"/><line x1="14.9" y1="17" x2="17.5" y2="19.5"/><line x1="17.5" y1="5" x2="14.9" y2="7.5"/></svg>`,
    T10: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4" r="2.5"/><circle cx="4" cy="17" r="2.5"/><circle cx="20" cy="17" r="2.5"/><line x1="12" y1="6.5" x2="6" y2="14.7"/><line x1="12" y1="6.5" x2="18" y2="14.7"/><line x1="6.5" y1="17" x2="17.5" y2="17"/></svg>`,
    T11: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="3" y1="12" x2="21" y2="12"/><path d="M8 4q3 4 0 8"/><path d="M16 4q-3 4 0 8"/></svg>`,
    T12: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="12" width="6" height="10"/><rect x="9" y="7" width="6" height="15"/><rect x="16" y="10" width="6" height="12"/><line x1="1" y1="22" x2="23" y2="22"/></svg>`,
    T13: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="3" x2="12" y2="21"/><line x1="5" y1="10" x2="19" y2="10"/><line x1="8" y1="18" x2="16" y2="18"/></svg>`,
    T14: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7" r="3"/><circle cx="15" cy="7" r="3"/><circle cx="12" cy="12" r="2.5"/><path d="M5 22v-7a4 4 0 0 1 8 0"/><path d="M11 22v-7a4 4 0 0 1 8 0"/></svg>`,
    T15: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="2" y1="22" x2="22" y2="22"/><line x1="2" y1="22" x2="2" y2="2"/><rect x="5" y="14" width="4" height="8"/><rect x="11" y="9" width="4" height="13"/><rect x="17" y="4" width="4" height="18"/></svg>`,
    T16: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c-2-1-7 1-7 7 0 3 2 4 3 5-3 1-4 3-3 6 1 3 5 3 7 2v2"/><path d="M12 2c2-1 7 1 7 7 0 3-2 4-3 5 3 1 4 3 3 6-1 3-5 3-7 2"/><line x1="12" y1="2" x2="12" y2="22"/></svg>`,
    T17: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-3 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M16 11h4a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-1l-2 2v-2h-2a2 2 0 0 1-2-2v-1"/></svg>`,
    T18: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/><line x1="4.9" y1="4.9" x2="7.1" y2="7.1"/><line x1="16.9" y1="16.9" x2="19.1" y2="19.1"/><line x1="19.1" y1="4.9" x2="16.9" y2="7.1"/><line x1="7.1" y1="16.9" x2="4.9" y2="19.1"/></svg>`,
    T19: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="22" x2="12" y2="11"/><path d="M12 16c0-5-7-7-7-7 0 5 5 7 7 7"/><path d="M12 13c0-4 7-6 7-6 0 4-5 6-7 6"/><line x1="8" y1="22" x2="16" y2="22"/></svg>`,
    T20: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21c3-3 7-11 11-11l5-5a1 1 0 0 1 1 1l-5 5c0 4-8 8-11 11-1 0-2-1-1-1z"/><circle cx="4.5" cy="19.5" r="2"/></svg>`,
    T21: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="17" cy="5" r="2.5"/><path d="M15 9l-5 4 3 2 1 7"/><path d="M10 13l-5 5"/><path d="M14 11l5 6"/><line x1="14" y1="8" x2="19" y2="7"/></svg>`,
    T22: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l9 3.5v7c0 5.5-9 10.5-9 10.5S3 18 3 12.5v-7z"/><rect x="9" y="13" width="6" height="5" rx="1"/><path d="M10 13v-2a2 2 0 0 1 4 0v2"/></svg>`,
    T23: `<svg class="theme-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="2" x2="19" y2="2"/><line x1="5" y1="22" x2="19" y2="22"/><path d="M5 2l7 9 7-9"/><path d="M5 22l7-9 7 9"/><line x1="9" y1="16" x2="15" y2="16"/></svg>`
  };

  const THEME_GROUPS = [
    { id: 'g-earth',   name: '地球・環境',       color: '#0F9594', bg: '#EAF5F4', ids: ['T02','T03','T05','T19'] },
    { id: 'g-tech',    name: 'テクノロジー',      color: '#2256D4', bg: '#EEF2FF', ids: ['T01','T07','T18','T22'] },
    { id: 'g-society', name: '社会・平和',         color: '#CC8800', bg: '#FFF8EB', ids: ['T04','T06','T10','T11','T14'] },
    { id: 'g-life',    name: '医療・暮らし',       color: '#B82860', bg: '#FEF0F5', ids: ['T08','T09','T12','T13','T15'] },
    { id: 'g-culture', name: '文化・表現・こころ', color: '#7030CC', bg: '#F5EEFF', ids: ['T16','T17','T20','T21','T23'] }
  ];

  const CAT_COLORS = {
    C01: '#8A4E20', C02: '#1E5096', C03: '#176845', C04: '#3E7818',
    C05: '#B02066', C06: '#5828A0', C07: '#7A6C00'
  };

  function setNav(tab) {
    navItems.forEach(el => el.classList.toggle('active', el.dataset.tab === tab));
  }

  function esc(str) {
    return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  function kwBadge(kind) {
    const t = KW_KIND[kind] || KW_KIND.concept;
    return `<span class="kw-badge-sm ${t.cls}">${t.label}</span>`;
  }

  function route() {
    const hash = location.hash || '#home';
    if (hash.startsWith('#/domain/')) { showDomainDetail(hash.replace('#/domain/', '')); }
    else if (hash.startsWith('#/kw/')) { showKeywordDetail(hash.replace('#/kw/', '')); }
    else if (hash.startsWith('#/theme/')) { showThemeDetail(hash.replace('#/theme/', '')); }
    else if (hash === '#search') { showSearch(); }
    else if (hash === '#favorites') { showFavorites(); }
    else if (hash === '#notes') { showNotes(); }
    else if (hash === '#glossary') { showGlossary(); }
    else { showHome(); }
  }

  // ── Home ──
  async function showHome() {
    setNav('home');
    root.innerHTML = '<div class="loading">読み込み中...</div>';
    const { categories, domains, themes } = await DataStore.getAll();

    const catMap = {};
    categories.forEach(c => { catMap[c.id] = c; });
    const grouped = {};
    categories.forEach(c => { grouped[c.id] = []; });
    domains.forEach(d => { if (grouped[d.categoryId]) grouped[d.categoryId].push(d); });

    let html = '<div class="home-wrap">';
    html += '<h2 class="page-title">学問深掘りMAP</h2>';
    html += '<p class="page-sub">「大学で何を学ぶか」の入口を探ろう</p>';

    // テーマ入口
    html += '<section class="theme-section"><h3 class="section-heading-top">気になる現象・テーマから入る</h3>';
    html += '<div class="theme-groups">';
    const themeMap = {};
    themes.forEach(t => { themeMap[t.id] = t; });
    THEME_GROUPS.forEach(g => {
      html += `<div class="theme-group"><div class="tg-label" style="color:${g.color}"><span class="tg-dot" style="background:${g.color}"></span>${esc(g.name)}</div><div class="tg-grid" style="background:${g.bg}">`;
      g.ids.forEach(tid => {
        const t = themeMap[tid];
        if (!t) return;
        html += `<a class="theme-card" href="#/theme/${tid}"><span class="theme-name">${esc(t.name)}</span></a>`;
      });
      html += '</div></div>';
    });
    html += '</div></section>';

    // 学問入口
    html += '<section class="domain-section"><h3 class="section-heading-top">学問領域から探す</h3>';
    categories.forEach(cat => {
      const list = grouped[cat.id];
      if (!list.length) return;
      const darkColor = CAT_COLORS[cat.id] || '#888';
      html += `<div class="cat-section">
        <div class="cat-heading">
          <span class="cat-block" style="background:${darkColor}"></span>
          ${esc(cat.name)}
        </div>
        <div class="domain-grid">`;
      list.forEach(d => {
        const fav = storage.isFavDomain(d.id);
        html += `<a class="domain-card" href="#/domain/${d.id}">
          <div class="card-top">
            <span class="domain-name">${esc(d.name)}</span>
            <button class="fav-btn ${fav ? 'active' : ''}" data-id="${d.id}" data-type="domain" aria-label="お気に入り">♥</button>
          </div>
          <p class="domain-tagline">${esc(d.tagline)}</p>
        </a>`;
      });
      html += '</div></div>';
    });
    html += '</section></div>';
    root.innerHTML = html;

    root.querySelectorAll('.fav-btn[data-type="domain"]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault(); e.stopPropagation();
        const added = storage.toggleFavDomain(btn.dataset.id);
        btn.classList.toggle('active', added);
      });
    });
  }

  // ── Theme Detail ──
  async function showThemeDetail(id) {
    setNav('home');
    root.innerHTML = '<div class="loading">読み込み中...</div>';
    const theme = await DataStore.getTheme(id);
    if (!theme) { root.innerHTML = '<p class="error">テーマが見つかりません</p>'; return; }

    const { domains, keywords } = await DataStore.getAll();
    const domMap = {};
    domains.forEach(d => { domMap[d.id] = d; });
    const kwMap = {};
    keywords.forEach(k => { kwMap[k.id] = k; });

    let html = `<div class="detail-wrap">
      <a class="back-btn" href="#home">← 戻る</a>
      <div class="theme-detail-header">
        ${THEME_ICONS[theme.id] ? THEME_ICONS[theme.id].replace('class="theme-svg"', 'class="theme-svg theme-svg-lg"') : `<span class="theme-icon-lg">${esc(theme.icon)}</span>`}
        <h2 class="detail-title">${esc(theme.name)}</h2>
        <p class="detail-desc">${esc(theme.desc)}</p>
      </div>
      <div class="theme-angles">`;

    theme.angles.forEach(angle => {
      const domain = angle.domainId ? domMap[angle.domainId] : null;
      const isPending = !domain;
      html += `<div class="angle-block ${isPending ? 'pending' : ''}">
        <div class="angle-label">${esc(angle.label)}</div>
        <p class="angle-text">${esc(angle.text)}</p>`;
      if (!isPending && angle.keywordIds && angle.keywordIds.length) {
        html += '<div class="angle-keywords">';
        angle.keywordIds.forEach(kwId => {
          const kw = kwMap[kwId];
          if (kw) {
            const t = KW_KIND[kw.kind] || KW_KIND.concept;
            html += `<a class="angle-kw-chip ${t.cls}" href="#/kw/${kw.id}">${esc(kw.word)}</a>`;
          }
        });
        html += '</div>';
      }
      if (!isPending && domain) {
        html += `<a class="angle-domain-link" href="#/domain/${domain.id}">→ ${esc(domain.name)} を詳しく見る</a>`;
      }
      html += '</div>';
    });

    html += '</div></div>';
    root.innerHTML = html;
  }

  // ── Domain Detail ──
  async function showDomainDetail(id) {
    setNav('home');
    root.innerHTML = '<div class="loading">読み込み中...</div>';

    const domain = await DataStore.getDomain(id);
    if (!domain) { root.innerHTML = '<p class="error">学問が見つかりません</p>'; return; }

    const subfields = await DataStore.getSubfieldsByDomain(id);
    const kwMap = {};
    await Promise.all(subfields.map(async sf => {
      kwMap[sf.id] = await DataStore.getKeywordsBySubfield(sf.id);
    }));

    const fav = storage.isFavDomain(id);
    const note = storage.getDomainNote(id);

    let html = `<div class="detail-wrap">
      <a class="back-btn" href="#home">← 戻る</a>
      <div class="detail-header">
        <div class="detail-title-row">
          <h2 class="detail-title">${esc(domain.name)}</h2>
          <button class="fav-btn-lg ${fav ? 'active' : ''}" data-id="${id}" data-type="domain">♥ お気に入り</button>
        </div>
        <p class="detail-tagline">${esc(domain.tagline)}</p>
        <p class="detail-desc">${esc(domain.description)}</p>
        <div class="detail-meta">
          <div class="meta-block">
            <strong>どうやって調べる学問か</strong>
            <ul>${domain.methods.map(m => `<li>${esc(m)}</li>`).join('')}</ul>
          </div>
          <div class="meta-block">
            <strong>関連する学部・学科</strong>
            <ul>${domain.relatedUnivDepts.map(d => `<li>${esc(d)}</li>`).join('')}</ul>
          </div>
          <div class="meta-block">
            <strong>関連する仕事</strong>
            <ul>${domain.relatedCareers.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
          </div>
          <div class="meta-block">
            <strong>となりの学問</strong>
            <ul>${domain.neighbors.map(n => n.id
              ? `<li><a class="neighbor-link" href="#/domain/${n.id}">${esc(n.name)}</a></li>`
              : `<li class="text-muted">${esc(n.name)}</li>`
            ).join('')}</ul>
          </div>
        </div>
      </div>`;

    html += '<div class="subfields-section">';
    html += '<h3 class="section-heading">専門分野と深掘りキーワード</h3>';
    html += `<p class="sf-guide">この学問には複数の専門分野があります。各分野のキーワードを読んで、大学でどんなことを研究・学べるか確認しよう。キーワードをタップすると詳しい解説が読めます。</p>`;
    html += '<div class="kw-kind-guide">';
    html += `<div class="kkg-row"><span class="kw-badge-sm kw-concept">専門用語</span><span class="kkg-desc">この学問の基本的な概念・理論</span></div>`;
    html += `<div class="kkg-row"><span class="kw-badge-sm kw-trend">研究のトレンド</span><span class="kkg-desc">今まさに研究が進んでいる最前線</span></div>`;
    html += `<div class="kkg-row"><span class="kw-badge-sm kw-social">社会の動き</span><span class="kkg-desc">社会・産業で注目されている動向</span></div>`;
    html += '</div>';

    const KW_ORDER = { concept: 0, trend: 1, social: 2 };
    subfields.forEach(sf => {
      const kws = (kwMap[sf.id] || []).slice().sort((a, b) => (KW_ORDER[a.kind] ?? 0) - (KW_ORDER[b.kind] ?? 0));
      html += `<div class="subfield-block">
        <div class="sf-header">
          <h4 class="sf-name">${esc(sf.name)}</h4>
        </div>
        <p class="sf-summary">${esc(sf.summary)}</p>
        <div class="sf-trend">
          <span class="trend-label">いまの流れ</span>
          <span class="trend-from">${esc(sf.currentTrend.from)}</span>
          <span class="trend-arrow">→</span>
          <span class="trend-to">${esc(sf.currentTrend.to)}</span>
        </div>
        <div class="course-examples">
          <span class="course-label">授業名の例</span>
          ${sf.courseExamples.map(c => `<span class="course-chip">${esc(c)}</span>`).join('')}
        </div>
        <div class="kw-list">`;
      kws.forEach(kw => {
        const t = KW_KIND[kw.kind] || KW_KIND.concept;
        const favKw = storage.isFavKeyword(kw.id);
        html += `<a class="kw-card-link" href="#/kw/${kw.id}" style="background:${t.bg};border-color:${t.border}">
          <div class="kw-card-top">
            ${kwBadge(kw.kind)}
            <button class="fav-btn-kw ${favKw ? 'active' : ''}" data-id="${kw.id}" aria-label="キーワードをお気に入り">♥</button>
          </div>
          <span class="kw-word">${esc(kw.word)}</span>
          <p class="kw-desc">${esc(kw.desc)}</p>
          ${kw.extraDomains && kw.extraDomains.length ? `<div class="kw-extra-domains">${kw.extraDomains.map(ed => `<span class="extra-domain-chip">${esc(ed)}</span>`).join('')}</div>` : ''}
        </a>`;
      });
      html += '</div></div>';
    });
    html += '</div>';

    html += `<div class="note-section">
      <h3 class="section-heading">メモ</h3>
      <textarea class="note-area" placeholder="気づいたこと・調べたいこと・進路との関連など">${esc(note)}</textarea>
    </div></div>`;

    root.innerHTML = html;

    root.querySelector('.fav-btn-lg').addEventListener('click', e => {
      const btn = e.currentTarget;
      const added = storage.toggleFavDomain(btn.dataset.id);
      btn.classList.toggle('active', added);
      btn.textContent = (added ? '♥ お気に入り済み' : '♥ お気に入り');
    });

    root.querySelectorAll('.fav-btn-kw').forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault(); e.stopPropagation();
        const added = storage.toggleFavKeyword(btn.dataset.id);
        btn.classList.toggle('active', added);
      });
    });

    const noteArea = root.querySelector('.note-area');
    noteArea.addEventListener('input', () => { storage.setDomainNote(id, noteArea.value); });
  }

  // ── Keyword Detail ──
  async function showKeywordDetail(id) {
    setNav('search');
    root.innerHTML = '<div class="loading">読み込み中...</div>';

    const kw = await DataStore.getKeyword(id);
    if (!kw) { root.innerHTML = '<p class="error">キーワードが見つかりません</p>'; return; }

    const { subfields, domains } = await DataStore.getAll();
    const sfMap = {};
    subfields.forEach(s => { sfMap[s.id] = s; });
    const domMap = {};
    domains.forEach(d => { domMap[d.id] = d; });

    const primarySfIds = kw.subfieldIds || [kw.subfieldId];
    const primaryDomains = [...new Set(primarySfIds.map(sfId => {
      const sf = sfMap[sfId];
      return sf ? domMap[sf.domainId] : null;
    }).filter(Boolean))];

    const relatedKws = await DataStore.getRelatedKeywords(kw.related || []);
    const t = KW_KIND[kw.kind] || KW_KIND.concept;
    const fav = storage.isFavKeyword(id);
    const note = storage.getKwNote(id);

    let html = `<div class="detail-wrap">
      <a class="back-btn" href="javascript:history.back()">← 戻る</a>
      <div class="kw-detail-header">
        ${kwBadge(kw.kind)}
        <div class="kw-detail-title-row">
          <h2 class="kw-detail-word" style="color:${t.border}">${esc(kw.word)}</h2>
          <button class="fav-btn-lg ${fav ? 'active' : ''}" data-id="${id}" data-type="kw">♥ 気になる</button>
        </div>
        <p class="kw-detail-desc">${esc(kw.desc)}</p>
      </div>`;

    // 関わる学問
    html += '<div class="kw-domains-section"><h3 class="section-heading">この言葉が出てくる学問</h3>';
    html += '<div class="kw-domains-list">';
    primaryDomains.forEach(d => {
      html += `<a class="kw-domain-block" href="#/domain/${d.id}">
        <span class="kw-domain-name">${esc(d.name)}</span>
        <span class="kw-domain-tagline">${esc(d.tagline)}</span>
      </a>`;
    });
    html += '</div></div>';

    // 学問ごとの見え方（views）
    if (kw.views && kw.views.length) {
      html += '<div class="kw-views-section"><h3 class="section-heading">学問によって見え方が違う</h3>';
      kw.views.forEach(v => {
        const sf = sfMap[v.subfieldId];
        const dom = sf ? domMap[sf.domainId] : null;
        html += `<div class="kw-view-block">
          <span class="kw-view-domain">${dom ? esc(dom.name) : ''}${sf ? ' › ' + esc(sf.name) : ''}</span>
          <p class="kw-view-text">${esc(v.text)}</p>
        </div>`;
      });
      html += '</div>';
    }

    // 関連キーワード
    if (relatedKws.length) {
      html += '<div class="related-kw-section"><h3 class="section-heading">つながるキーワード</h3>';
      html += '<div class="related-kw-list">';
      relatedKws.forEach(rk => {
        const rt = KW_KIND[rk.kind] || KW_KIND.concept;
        html += `<a class="related-kw-chip" href="#/kw/${rk.id}" style="background:${rt.bg};border-color:${rt.border}">${esc(rk.word)}</a>`;
      });
      html += '</div></div>';
    }

    // 検索ワード
    if (kw.searchTerms && kw.searchTerms.length) {
      html += '<div class="search-terms-section"><h3 class="section-heading">調べるときの検索ワード</h3>';
      html += '<div class="search-terms-list">';
      kw.searchTerms.forEach(term => {
        const q = encodeURIComponent(term);
        html += `<a class="search-term-btn" href="https://www.google.com/search?q=${q}" target="_blank" rel="noopener">${esc(term)} 🔍</a>`;
      });
      html += '</div></div>';
    }

    // メモ
    html += `<div class="note-section">
      <h3 class="section-heading">メモ</h3>
      <textarea class="note-area" placeholder="気になった理由・他の言葉との関連・調べてみたこと">${esc(note)}</textarea>
    </div></div>`;

    root.innerHTML = html;

    root.querySelector('.fav-btn-lg').addEventListener('click', e => {
      const btn = e.currentTarget;
      const added = storage.toggleFavKeyword(btn.dataset.id);
      btn.classList.toggle('active', added);
      btn.textContent = (added ? '♥ 気になる済み' : '♥ 気になる');
    });

    const noteArea = root.querySelector('.note-area');
    noteArea.addEventListener('input', () => { storage.setKwNote(id, noteArea.value); });
  }

  // ── Search ──
  async function showSearch() {
    setNav('search');
    root.innerHTML = '<div class="loading">読み込み中...</div>';

    const { categories, domains, subfields } = await DataStore.getAll();
    const catMap = {};
    categories.forEach(c => { catMap[c.id] = c; });
    const sfMap = {};
    subfields.forEach(s => { sfMap[s.id] = s; });
    const dMap = {};
    domains.forEach(d => { dMap[d.id] = d; });

    // isAll=true → カテゴリ名+ドット表示 / false → tagline表示（絞り込み時に重複しない）
    function domainChipsHtml(list, isAll) {
      return list.map(d => {
        const cat = catMap[d.categoryId];
        const col = CAT_COLORS[d.categoryId] || '#888';
        const subHtml = isAll
          ? `<span class="sdc-tag"><span class="sdc-cat-dot" style="background:${col}"></span>${cat ? esc(cat.name) : ''}</span>`
          : `<span class="sdc-tag sdc-tag-line">${esc(d.tagline)}</span>`;
        return `<a class="search-domain-chip" href="#/domain/${d.id}">
          <span class="sdc-info">
            <span class="sdc-name">${esc(d.name)}</span>
            ${subHtml}
          </span>
          <span class="sdc-arrow">›</span>
        </a>`;
      }).join('');
    }

    const CAT_SHORT = {
      C01: '人文科学', C02: '社会科学', C03: '理工・情報',
      C04: '農学・環境', C05: '医療・福祉', C06: '教育・心理', C07: '芸術・生活'
    };
    let tabsHtml = `<button class="genre-tab active" data-cat="all">すべて</button>`;
    categories.forEach(cat => {
      tabsHtml += `<button class="genre-tab" data-cat="${cat.id}">${esc(CAT_SHORT[cat.id] || cat.name)}</button>`;
    });

    root.innerHTML = `<div class="search-wrap">
      <h2 class="page-title">検索・言葉から探す</h2>
      <input class="search-input" type="text" placeholder="学問名・キーワードを入力" autocomplete="off">
      <div class="search-results-area" id="searchResultsArea" style="display:none"></div>
      <div class="browse-area" id="browseArea">
        <div class="filter-section">
          <p class="filter-label">ジャンルで絞り込む（タップして切り替え）</p>
          <div class="search-genre-tabs">${tabsHtml}</div>
        </div>
        <p class="domain-count-label" id="domainCount">${domains.length}件の学問領域をタップで詳細を見る</p>
        <div class="search-domain-grid" id="domainGrid">${domainChipsHtml(domains, true)}</div>
      </div>
    </div>`;

    const input = root.querySelector('.search-input');
    const resultsEl = root.querySelector('#searchResultsArea');
    const browseEl = root.querySelector('#browseArea');

    root.querySelectorAll('.genre-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        root.querySelectorAll('.genre-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const catId = tab.dataset.cat;
        const isAll = catId === 'all';
        const filtered = isAll ? domains : domains.filter(d => d.categoryId === catId);
        const countEl = root.querySelector('#domainCount');
        countEl.textContent = isAll
          ? `${filtered.length}件の学問領域をタップで詳細を見る`
          : `${filtered.length}件`;
        root.querySelector('#domainGrid').innerHTML = domainChipsHtml(filtered, isAll);
      });
    });

    let timer;
    input.addEventListener('input', () => {
      clearTimeout(timer);
      if (!input.value.trim()) {
        resultsEl.style.display = 'none';
        browseEl.style.display = '';
        return;
      }
      browseEl.style.display = 'none';
      timer = setTimeout(async () => {
        const q = input.value.trim();
        const results = await DataStore.search(q);
        resultsEl.style.display = '';
        if (!results.length) { resultsEl.innerHTML = '<p class="no-result">見つかりませんでした</p>'; return; }

        let html = '';
        results.forEach(r => {
          if (r.type === 'domain') {
            html += `<a class="search-item domain" href="#/domain/${r.item.id}">
              <span class="si-type">学問領域</span>
              <span class="si-name">${esc(r.item.name)}</span>
              <span class="si-sub">${esc(r.item.tagline)}</span>
            </a>`;
          } else if (r.type === 'subfield') {
            const d = dMap[r.item.domainId];
            html += `<a class="search-item subfield" href="#/domain/${r.item.domainId}">
              <span class="si-type">専門分野</span>
              <span class="si-name">${esc(r.item.name)}</span>
              <span class="si-sub">${d ? esc(d.name) + ' ›' : ''} ${esc(r.item.summary)}</span>
            </a>`;
          } else {
            const sfId = r.item.subfieldId || (r.item.subfieldIds && r.item.subfieldIds[0]);
            const sf = sfMap[sfId];
            const d = sf ? dMap[sf.domainId] : null;
            html += `<a class="search-item keyword" href="#/kw/${r.item.id}">
              <span class="si-type">${kwBadge(r.item.kind)}</span>
              <span class="si-name">${esc(r.item.word)}</span>
              <span class="si-sub">${d ? esc(d.name) + ' › ' : ''}${sf ? esc(sf.name) : ''}</span>
            </a>`;
          }
        });
        resultsEl.innerHTML = html;
      }, 250);
    });

    input.focus();
  }

  // ── Favorites ──
  async function showFavorites() {
    setNav('favorites');
    root.innerHTML = '<div class="loading">読み込み中...</div>';

    const favDomainIds = storage.getFavDomains();
    const favKwIds = storage.getFavKeywords();

    const [favDomains, favKws] = await Promise.all([
      DataStore.getFavDomains(favDomainIds),
      DataStore.getFavKeywords(favKwIds)
    ]);

    let html = '<div class="home-wrap"><h2 class="page-title">お気に入り</h2>';

    if (favDomains.length) {
      html += '<h3 class="fav-section-title">学問領域</h3><div class="domain-grid">';
      favDomains.forEach(d => {
        html += `<a class="domain-card" href="#/domain/${d.id}">
          <div class="card-top">
            <span class="domain-name">${esc(d.name)}</span>
            <button class="fav-btn active" data-id="${d.id}" data-type="domain">♥</button>
          </div>
          <p class="domain-tagline">${esc(d.tagline)}</p>
        </a>`;
      });
      html += '</div>';
    }

    if (favKws.length) {
      html += '<h3 class="fav-section-title" style="margin-top:20px">気になる言葉</h3>';

      // ドメイン頻度
      const { subfields, domains } = await DataStore.getAll();
      const sfMap = {};
      subfields.forEach(s => { sfMap[s.id] = s; });
      const dMap = {};
      domains.forEach(d => { dMap[d.id] = d; });
      const domFreq = {};
      favKws.forEach(kw => {
        const sfId = kw.subfieldId || (kw.subfieldIds && kw.subfieldIds[0]);
        const sf = sfMap[sfId];
        if (sf) {
          domFreq[sf.domainId] = (domFreq[sf.domainId] || 0) + 1;
        }
      });
      const maxFreq = Math.max(...Object.values(domFreq), 1);
      if (Object.keys(domFreq).length > 1) {
        html += '<div class="domain-freq-chart"><p class="chart-title">よく出てくる学問</p>';
        Object.entries(domFreq).sort((a,b) => b[1]-a[1]).forEach(([dId, cnt]) => {
          const d = dMap[dId];
          if (!d) return;
          const pct = Math.round((cnt / maxFreq) * 100);
          html += `<div class="freq-row">
            <span class="freq-label">${esc(d.name)}</span>
            <div class="freq-bar-wrap"><div class="freq-bar" style="width:${pct}%"></div></div>
            <span class="freq-count">${cnt}</span>
          </div>`;
        });
        html += '</div>';
      }

      html += '<div class="fav-kw-list">';
      favKws.forEach(kw => {
        const t = KW_KIND[kw.kind] || KW_KIND.concept;
        html += `<a class="fav-kw-item" href="#/kw/${kw.id}" style="border-left:4px solid ${t.border}">
          ${kwBadge(kw.kind)}
          <span class="fav-kw-word">${esc(kw.word)}</span>
          <p class="fav-kw-desc">${esc(kw.desc.slice(0,60))}…</p>
        </a>`;
      });
      html += '</div>';
    }

    if (!favDomains.length && !favKws.length) {
      html += '<div class="empty-state"><p>お気に入りはまだありません</p><p class="empty-hint">学問カードや言葉の ♥ を押して追加できます</p></div>';
    }

    html += '</div>';
    root.innerHTML = html;

    root.querySelectorAll('.fav-btn[data-type="domain"]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault(); e.stopPropagation();
        storage.toggleFavDomain(btn.dataset.id);
        showFavorites();
      });
    });
  }

  // ── Notes / Research Notebook ──
  async function showNotes() {
    setNav('notes');
    const nb = storage.getNotebook();

    const QUESTION_TYPES = [
      { key: 'qt0', label: 'なぜ？',             hint: '原因・理由を探る',            color: '#0F9594' },
      { key: 'qt1', label: '本当に？',            hint: '前提・常識を疑う',            color: '#2256D4' },
      { key: 'qt2', label: '違う場所・時代では？', hint: '日本と海外・今と昔を比べる',  color: '#CC8800' },
      { key: 'qt3', label: 'どうすれば？',        hint: '解決策・改善案を考える',       color: '#7030CC' },
      { key: 'qt4', label: '誰にとって？',        hint: '立場・利害関係者を変えてみる', color: '#B82860' }
    ];

    const favKwIds = storage.getFavKeywords();
    const favKws = await DataStore.getFavKeywords(favKwIds);

    let html = `<div class="home-wrap">
      <h2 class="page-title">学部研究ノート</h2>
      <p class="page-sub">気になったことを書き留めて、自分の「問い」を育てよう</p>

      <div class="notebook-section">
        <h3 class="nb-step-title"><span class="nb-step-num">1</span> 気になった学問・言葉</h3>
        <textarea class="nb-area" data-key="step1" placeholder="どんな学問・言葉が気になった？（例：教育神経科学、マテリアルズ・インフォマティクス）">${esc(nb.step1)}</textarea>
      </div>

      <div class="notebook-section">
        <h3 class="nb-step-title"><span class="nb-step-num">2</span> なぜ・どんな場面で気になった？</h3>
        <div class="nb-subq">
          <p class="nb-subq-label">どんな場面で出会った？</p>
          <textarea class="nb-area nb-area-sm" data-key="step2a" placeholder="ニュースで見た　授業で出てきた　日常の出来事から気になった　本で読んだ…">${esc(nb.step2a || '')}</textarea>
        </div>
        <div class="nb-subq">
          <p class="nb-subq-label">なぜ自分がそれに引っかかったと思う？</p>
          <textarea class="nb-area nb-area-sm" data-key="step2b" placeholder="もともと〇〇に関心があった　身近な問題と感じた　将来の仕事と重なる気がした…">${esc(nb.step2b || '')}</textarea>
        </div>
      </div>

      <div class="notebook-section">
        <h3 class="nb-step-title"><span class="nb-step-num">3</span> 志望大学の学びを深掘りする</h3>
        <div class="nb-subq">
          <p class="nb-subq-label">① 大学HP・シラバス・研究室紹介で気になった用語・キーワード・カリキュラム名</p>
          <textarea class="nb-area nb-area-sm" data-key="step3a" placeholder="例：「行動経済学」「計量テキスト分析」「フィールドワーク演習」「○○ゼミ」…">${esc(nb.step3a || '')}</textarea>
        </div>
        <div class="nb-subq">
          <p class="nb-subq-label">② ①の語について、調べたこと</p>
          <textarea class="nb-area nb-area-sm" data-key="step3b" placeholder="どんな意味？どんな研究に使われる？この学部でどう学ぶ？…">${esc(nb.step3b || '')}</textarea>
        </div>
        <div class="nb-subq">
          <p class="nb-subq-label">③ 調べたら出てきた疑問点</p>
          <textarea class="nb-area nb-area-sm" data-key="step3c" placeholder="もっと知りたいこと　次に調べてみたいキーワード　まだわからないこと…">${esc(nb.step3c || '')}</textarea>
        </div>
      </div>

      <div class="notebook-section">
        <h3 class="nb-step-title"><span class="nb-step-num">4</span> 次に調べたいこと・出てきた疑問</h3>
        <textarea class="nb-area" data-key="step4" placeholder="調べたら新しい疑問が出た。次に見てみたいキーワードは？">${esc(nb.step4)}</textarea>
      </div>`;

    if (favKws.length >= 2) {
      html += `<div class="notebook-section">
        <h3 class="nb-step-title">つながりメモ</h3>
        <p class="nb-hint">気になった言葉を2つ選んで「この2つはどうつながる？」と書いてみよう。問いは知識と知識がつながったときに生まれる。</p>
        <div class="fav-kw-chips">`;
      favKws.slice(0, 8).forEach(kw => {
        const t = KW_KIND[kw.kind] || KW_KIND.concept;
        html += `<span class="fav-mini-chip" style="border-color:${t.border}">${esc(kw.word)}</span>`;
      });
      html += `</div>
        <textarea class="nb-area" data-key="connections" placeholder="（例）「認知負荷理論」と「アダプティブラーニング」→ AIが認知の限界に合わせて自動調整できれば…">${esc(nb.connections)}</textarea>
      </div>`;
    }

    html += `<div class="notebook-section">
      <h3 class="nb-step-title">問いの型ヒント</h3>
      <p class="nb-hint">全部の角度で考えなくてOK。「これは書けそう」と思ったものだけ、自由に書いてみよう。</p>`;
    QUESTION_TYPES.forEach(qt => {
      html += `<div class="qt-block2" style="border-left-color:${qt.color}">
        <div class="qt-header">
          <span class="qt-dot" style="background:${qt.color}"></span>
          <div class="qt-text">
            <strong>${esc(qt.label)}</strong>
            <span>${esc(qt.hint)}</span>
          </div>
        </div>
        <textarea class="nb-area nb-area-sm" data-key="${qt.key}" placeholder="思いついたら書いてみよう（書けなくてもOK）">${esc(nb[qt.key] || '')}</textarea>
      </div>`;
    });
    html += `</div>

      <button class="copy-btn" id="copyBtn">ノートをコピーする</button>
    </div>`;

    root.innerHTML = html;

    root.querySelectorAll('.nb-area').forEach(area => {
      area.addEventListener('input', () => {
        const nb = storage.getNotebook();
        nb[area.dataset.key] = area.value;
        storage.setNotebook(nb);
      });
    });

    document.getElementById('copyBtn').addEventListener('click', () => {
      const nb = storage.getNotebook();
      const text = [
        '【学部研究ノート】',
        '',
        '1. 気になった学問・言葉',
        nb.step1 || '（未記入）',
        '',
        '2. なぜ・どんな場面で気になった？',
        '  出会った場面: ' + (nb.step2a || '（未記入）'),
        '  引っかかった理由: ' + (nb.step2b || '（未記入）'),
        '',
        '3. 志望大学の学びを深掘りする',
        '  ①気になった用語・キーワード・カリキュラム名: ' + (nb.step3a || '（未記入）'),
        '  ②①について調べたこと: ' + (nb.step3b || '（未記入）'),
        '  ③調べたら出てきた疑問点: ' + (nb.step3c || '（未記入）'),
        '',
        '4. 次に調べたいこと',
        nb.step4 || '（未記入）',
        '',
        '5. つながりメモ',
        nb.connections || '（未記入）',
        '',
        '6. 問いの型ヒント',
        ...QUESTION_TYPES.map(qt => `  ${qt.label} ${nb[qt.key] ? nb[qt.key] : '（未記入）'}`)
      ].join('\n');
      navigator.clipboard.writeText(text).then(() => {
        const btn = document.getElementById('copyBtn');
        if (btn) { btn.textContent = 'コピーしました'; setTimeout(() => { btn.textContent = 'ノートをコピーする'; }, 2000); }
      });
    });
  }

  // ── Glossary ──
  let _glossaryData = null;

  async function showGlossary() {
    setNav('glossary');
    root.innerHTML = '<div class="loading">読み込み中...</div>';
    try {
      if (!_glossaryData) {
        _glossaryData = await DataStore.getGlossary();
      }
      renderGlossary(_glossaryData, 'all', '');
    } catch (err) {
      root.innerHTML = `<div class="home-wrap"><p style="color:red;padding:20px">用語集の読み込みに失敗しました。<br>エラー: ${esc(String(err))}</p></div>`;
    }
  }

  function renderGlossary(allItems, activeFieldId, searchText) {
    const learnedIds = storage.getLearnedGlossary();
    const totalLearned = allItems.filter(i => learnedIds.includes(i.id)).length;

    const fields = [];
    const seen = new Set();
    allItems.forEach(item => {
      if (!seen.has(item.fieldId)) {
        seen.add(item.fieldId);
        fields.push({ id: item.fieldId, name: item.field });
      }
    });

    let filtered = allItems;
    if (activeFieldId !== 'all') {
      filtered = filtered.filter(i => i.fieldId === activeFieldId);
    }
    if (searchText.trim()) {
      const q = searchText.toLowerCase();
      filtered = filtered.filter(i =>
        i.word.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q)
      );
    }

    const pct = Math.round((totalLearned / allItems.length) * 100);

    let html = '<div class="home-wrap">';
    html += '<h2 class="page-title">用語集</h2>';
    html += `<p class="glossary-intro">大学カリキュラムで出てくる専門用語を分野別にまとめました。覚えたら <strong>□</strong> をチェックしよう。</p>`;

    html += `<div class="gp-wrap">
      <div class="gp-bar-outer"><div class="gp-bar-inner" style="width:${pct}%"></div></div>
      <span class="gp-count">${totalLearned} / ${allItems.length} 語 覚えた</span>
    </div>`;

    html += `<div class="glossary-search-row">
      <input type="text" id="glossarySearch" class="glossary-search" placeholder="用語・説明を検索..." value="${esc(searchText)}">
    </div>`;

    html += '<div class="glossary-tabs-wrap"><div class="glossary-tabs">';
    html += `<button class="gf-tab${activeFieldId === 'all' ? ' active' : ''}" data-field="all">すべて</button>`;
    fields.forEach(f => {
      html += `<button class="gf-tab${activeFieldId === f.id ? ' active' : ''}" data-field="${f.id}">${esc(f.name)}</button>`;
    });
    html += '</div></div>';

    if (activeFieldId !== 'all' || searchText.trim()) {
      html += `<p class="glossary-count">${filtered.length} 語</p>`;
    }

    if (filtered.length === 0) {
      html += '<div class="empty-state"><p>該当する用語がありません</p></div>';
    } else {
      html += '<ul class="glossary-list">';
      filtered.forEach(item => {
        const learned = learnedIds.includes(item.id);
        html += `<li class="gl-item${learned ? ' gl-learned' : ''}">
          <button class="gl-check" data-id="${esc(item.id)}">${learned ? '☑' : '☐'}</button>
          <div class="gl-body">
            <div class="gl-top">
              <span class="gl-word">${esc(item.word)}</span>
              ${activeFieldId === 'all' ? `<span class="gl-field-tag">${esc(item.field)}</span>` : ''}
            </div>
            <p class="gl-desc">${esc(item.desc)}</p>
          </div>
        </li>`;
      });
      html += '</ul>';
    }

    html += '</div>';
    root.innerHTML = html;

    root.querySelectorAll('.gf-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        const sv = document.getElementById('glossarySearch')?.value || '';
        renderGlossary(allItems, btn.dataset.field, sv);
      });
    });

    const si = document.getElementById('glossarySearch');
    if (si) {
      si.addEventListener('input', () => {
        renderGlossary(allItems, activeFieldId, si.value);
      });
    }

    root.querySelectorAll('.gl-check').forEach(btn => {
      btn.addEventListener('click', () => {
        storage.toggleLearnedGlossary(btn.dataset.id);
        const sv = document.getElementById('glossarySearch')?.value || '';
        renderGlossary(allItems, activeFieldId, sv);
      });
    });
  }

  function init() {
    window.addEventListener('hashchange', route);
    navItems.forEach(item => {
      item.addEventListener('click', e => {
        e.preventDefault();
        const tab = item.dataset.tab;
        location.hash = tab === 'home' ? '#home' : '#' + tab;
      });
    });
    route();
  }

  return { init };
})();

document.addEventListener('DOMContentLoaded', () => App.init());
