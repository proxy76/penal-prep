(() => {
  'use strict';

  const $app = document.getElementById('app');
  const $back = document.getElementById('btn-back');
  const $timer = document.getElementById('timer');
  const LETTERS = 'ABCDE';
  const LS = {
    get(k, d) { try { const v = localStorage.getItem('pp:' + k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('pp:' + k, JSON.stringify(v)); } catch { /* plin */ } },
    del(k) { try { localStorage.removeItem('pp:' + k); } catch { /* */ } },
  };

  /* ---------- utilitare ---------- */
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const paras = (s) => String(s ?? '').split(/\n{2,}/).map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
  const fmt = (n) => (Math.round(n * 100) / 100).toLocaleString('ro-RO', { maximumFractionDigits: 2 });
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const letters = (arr) => arr.map((i) => LETTERS[i]).join(', ');
  const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
  const byId = (list, id) => list.find((x) => x.id === id);
  const Q = (id) => byId(PP.questions, id);
  const chapter = (id) => byId(PP.chapters, id);
  const qOfChapter = (id) => PP.questions.filter((q) => q.ch === id);
  /* Grilă „de examen”: 3 variante, una sau două corecte (formatul din modele). */
  const examEligible = (q) => q.opts.length === 3 && q.ans.length >= 1 && q.ans.length <= 2;

  function setTitle(t, back) {
    document.getElementById('title').innerHTML = `<a href="#/">${esc(t || 'Penal PG1')}</a>`;
    $back.hidden = !back;
    $back.onclick = () => { location.hash = back; };
    document.title = (t ? t + ' – ' : '') + 'Penal PG1';
  }
  function render(html) { $app.innerHTML = html; $app.scrollTop = 0; window.scrollTo(0, 0); }

  /* ---------- statistici ---------- */
  const stats = LS.get('stats', {}); // qid -> {n, ok, last}
  function record(qid, ok) {
    const s = stats[qid] || { n: 0, ok: 0, last: null };
    s.n++; if (ok) s.ok++; s.last = ok;
    stats[qid] = s; LS.set('stats', stats);
  }
  function chapterProgress(id) {
    const qs = qOfChapter(id);
    const seen = qs.filter((q) => stats[q.id]).length;
    const good = qs.filter((q) => stats[q.id] && stats[q.id].last).length;
    return { total: qs.length, seen, good };
  }

  /* ---------- componente ---------- */
  function sourcesBlock(q) {
    const ex = (q.ex || []).map((e) => `<blockquote><span class="q">${esc(e.t)}</span><cite>${esc(e.r)}</cite></blockquote>`).join('');
    const note = q.note ? `<p class="note">${esc(q.note)}</p>` : '';
    return `<div class="explain">
      <div class="key"><strong>Răspuns corect: ${letters(q.ans)}</strong><br><small>${esc(q.key)}</small></div>
      ${note}
      ${ex ? `<h4>Din materiale</h4>${ex}` : ''}
    </div>`;
  }

  function questionCard(q, opts) {
    const { sel = [], checked = false, num = '', name = 'q' } = opts;
    const items = q.opts.map((o, i) => {
      let cls = 'opt';
      if (sel.includes(i)) cls += ' sel';
      if (checked) {
        if (q.ans.includes(i)) cls += ' right';
        if (sel.includes(i) && !q.ans.includes(i)) cls += ' wrong';
        if (!sel.includes(i) && q.ans.includes(i)) cls += ' missed';
      }
      return `<button type="button" class="${cls}" data-opt="${i}" data-name="${name}" ${checked ? 'disabled' : ''}>
        <span class="lt">${LETTERS[i]}</span><span class="ot">${esc(o)}</span></button>`;
    }).join('');
    return `<article class="qcard">
      <div class="qmeta">${num ? `<span class="qnum">${esc(num)}</span>` : ''}<span class="src">${esc(q.src)}</span></div>
      <div class="stem">${paras(q.stem)}</div>
      <div class="opts">${items}</div>
    </article>`;
  }

  /* ================= ECRANE ================= */

  function home() {
    setTitle('Penal PG1');
    const totalQ = PP.questions.length;
    const seen = PP.questions.filter((q) => stats[q.id]).length;
    const wrong = PP.questions.filter((q) => stats[q.id] && stats[q.id].last === false).length;
    const hist = LS.get('simhist', []);
    const last = hist[hist.length - 1];
    render(`
      <section class="hero">
        <h2>Drept penal. Partea generală I</h2>
        <p>Antrenament pentru examen: grile pe capitole cu feedback din materiale și simulări în formatul modelelor de examen, corectate după barem.</p>
      </section>
      <nav class="menu">
        <a class="tile" href="#/capitole"><span class="ti">📚</span><span><b>Teste pe capitole</b><small>${totalQ} grile · ${seen} rezolvate</small></span></a>
        <a class="tile" href="#/simulare"><span class="ti">📝</span><span><b>Simulare examen</b><small>6 grile din toată materia + subiecte teoretice + speță${last ? ` · ultima: ${fmt(last.score)}/${fmt(last.max)}` : ''}</small></span></a>
        <a class="tile" href="#/modele"><span class="ti">🗂️</span><span><b>Modele de examen</b><small>Subiectele oficiale, cu baremul oficial</small></span></a>
        <a class="tile" href="#/greseli"><span class="ti">🔁</span><span><b>Reia greșelile</b><small>${wrong} grile greșite la ultima încercare</small></span></a>
        <a class="tile" href="#/despre"><span class="ti">ℹ️</span><span><b>Surse și corectare</b><small>De unde provin întrebările și răspunsurile</small></span></a>
      </nav>`);
  }

  function chaptersList() {
    setTitle('Teste pe capitole', '#/');
    const rows = PP.chapters.map((c) => {
      const p = chapterProgress(c.id);
      const pct = p.total ? Math.round((p.good / p.total) * 100) : 0;
      return `<a class="tile ch" href="#/capitol/${c.id}">
        <span class="chnr">${c.nr}</span>
        <span><b>${esc(c.title)}</b><small>${p.total} grile · ${p.seen} rezolvate · ${p.good} corecte</small>
        <span class="bar"><i style="width:${pct}%"></i></span></span></a>`;
    }).join('');
    render(`<nav class="menu">${rows}</nav>`);
  }

  function chapterStart(id) {
    const c = chapter(id); if (!c) return home();
    setTitle(c.short, '#/capitole');
    const qs = qOfChapter(id);
    const nExam = qs.filter((q) => q.exam).length;
    const p = chapterProgress(id);
    render(`
      <section class="panel">
        <h2>${c.nr}. ${esc(c.title)}</h2>
        <p class="muted">Tratat: C. Mitrache, Cr. Mitrache, <i>Drept penal român. Partea generală</i>, ed. a VI-a, 2025 – ${esc(c.mitrache)}.</p>
        <p>${qs.length} grile (${nExam} din subiecte de examen). Rezolvate: ${p.seen}, corecte la ultima încercare: ${p.good}.</p>
        <p class="muted">După fiecare răspuns vezi răspunsul corect, sursa lui și pasajele relevante din materiale. O grilă se punctează doar dacă ai ales exact variantele corecte (ca în barem).</p>
      </section>
      <div class="actions col">
        <button class="btn primary" data-go="all">Test complet (${qs.length} grile, ordine aleatorie)</button>
        <button class="btn" data-go="10">Test scurt – 10 grile aleatorii</button>
        ${nExam ? `<button class="btn" data-go="exam">Doar grile din examene (${nExam})</button>` : ''}
        <button class="btn" data-go="new">Doar grile nerezolvate (${qs.length - p.seen})</button>
      </div>`);
    $app.querySelectorAll('[data-go]').forEach((b) => b.onclick = () => {
      let list = shuffle(qs);
      const g = b.dataset.go;
      if (g === '10') list = list.slice(0, 10);
      if (g === 'exam') list = list.filter((q) => q.exam);
      if (g === 'new') list = list.filter((q) => !stats[q.id]);
      if (!list.length) { alert('Nu există grile pentru această opțiune.'); return; }
      startQuiz({ title: c.short, back: `#/capitol/${id}`, qids: list.map((q) => q.id) });
    });
  }

  function mistakes() {
    setTitle('Reia greșelile', '#/');
    const list = PP.questions.filter((q) => stats[q.id] && stats[q.id].last === false);
    if (!list.length) {
      render(`<section class="panel"><p>Nu ai grile greșite la ultima încercare. 🎉</p><a class="btn" href="#/capitole">Mergi la capitole</a></section>`);
      return;
    }
    startQuiz({ title: 'Greșeli', back: '#/', qids: shuffle(list).map((q) => q.id) });
  }

  /* ---------- quiz cu feedback imediat ---------- */
  let quiz = null;
  function startQuiz(cfg) {
    quiz = { ...cfg, idx: 0, sel: [], checked: false, results: {} };
    sessionStorage.setItem('pp:quiz', JSON.stringify(quiz));
    location.hash = '#/quiz';
  }
  function quizScreen() {
    if (!quiz) { try { quiz = JSON.parse(sessionStorage.getItem('pp:quiz')); } catch { quiz = null; } }
    if (!quiz) return home();
    setTitle(quiz.title, quiz.back);
    if (quiz.idx >= quiz.qids.length) return quizEnd();
    const q = Q(quiz.qids[quiz.idx]);
    const n = quiz.qids.length;
    const done = Object.keys(quiz.results).length;
    const good = Object.values(quiz.results).filter(Boolean).length;
    let verdict = '';
    if (quiz.checked) {
      const ok = sameSet(quiz.sel, q.ans);
      verdict = `<div class="verdict ${ok ? 'ok' : 'ko'}">${ok ? '✔ Corect' : '✘ Greșit'}${quiz.sel.length ? ` – ai ales ${letters(quiz.sel.slice().sort())}` : ' – nu ai ales nimic'}</div>${sourcesBlock(q)}`;
    }
    render(`
      <div class="progress"><span>Grila ${quiz.idx + 1} din ${n}</span><span>${good}/${done} corecte</span></div>
      <div class="bar thin"><i style="width:${(quiz.idx / n) * 100}%"></i></div>
      ${questionCard(q, { sel: quiz.sel, checked: quiz.checked })}
      ${verdict}
      <div class="sticky-actions">
        ${quiz.checked
          ? `<button class="btn primary" id="next">${quiz.idx + 1 < n ? 'Următoarea →' : 'Vezi rezultatul'}</button>`
          : `<button class="btn primary" id="check" ${quiz.sel.length ? '' : 'disabled'}>Verifică</button>`}
      </div>`);
    $app.querySelectorAll('.opt').forEach((b) => b.onclick = () => {
      const i = +b.dataset.opt;
      quiz.sel = quiz.sel.includes(i) ? quiz.sel.filter((x) => x !== i) : [...quiz.sel, i];
      b.classList.toggle('sel');
      document.getElementById('check').disabled = !quiz.sel.length;
    });
    const chk = document.getElementById('check');
    if (chk) chk.onclick = () => {
      const ok = sameSet(quiz.sel, q.ans);
      quiz.checked = true; quiz.results[q.id] = ok; record(q.id, ok);
      sessionStorage.setItem('pp:quiz', JSON.stringify(quiz));
      quizScreen();
      const v = $app.querySelector('.verdict'); if (v) v.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    const nx = document.getElementById('next');
    if (nx) nx.onclick = () => {
      quiz.idx++; quiz.sel = []; quiz.checked = false;
      sessionStorage.setItem('pp:quiz', JSON.stringify(quiz));
      quizScreen();
    };
  }
  function quizEnd() {
    const ids = Object.keys(quiz.results);
    const good = ids.filter((id) => quiz.results[id]).length;
    const wrong = ids.filter((id) => !quiz.results[id]);
    render(`
      <section class="panel center">
        <h2>Rezultat</h2>
        <p class="big">${good} / ${ids.length}</p>
        <p class="muted">${fmt((good / Math.max(ids.length, 1)) * 100)}% grile corecte · echivalent ${fmt(good * 0.5)} p din ${fmt(ids.length * 0.5)} p (0,5 p/grilă)</p>
      </section>
      ${wrong.length ? `<h3>Grile greșite</h3>${wrong.map((id) => { const q = Q(id); return `<details class="rev"><summary>${esc(q.stem.slice(0, 140))}${q.stem.length > 140 ? '…' : ''}</summary>${questionCard(q, { checked: true })}${sourcesBlock(q)}</details>`; }).join('')}` : ''}
      <div class="actions col">
        ${wrong.length ? '<button class="btn primary" id="redo">Reia doar greșelile</button>' : ''}
        <a class="btn" href="${quiz.back}">Înapoi</a>
      </div>`);
    const r = document.getElementById('redo');
    if (r) r.onclick = () => startQuiz({ title: quiz.title, back: quiz.back, qids: shuffle(wrong) });
  }

  /* ================= SIMULARE / MODELE ================= */
  let exam = LS.get('exam', null);
  let timerInt = null;

  function buildSimulation() {
    const used = new Set();
    const grile = PP.simSlots.map((chs) => {
      const pool = PP.questions.filter((q) => chs.includes(q.ch) && examEligible(q) && !used.has(q.id));
      // preferă grilele nerezolvate sau greșite
      const fresh = pool.filter((q) => !stats[q.id] || stats[q.id].last === false);
      const q = pick(fresh.length ? fresh : pool);
      if (q) used.add(q.id);
      return q && q.id;
    }).filter(Boolean);
    // speță oficială, apoi subiecte teoretice care completează totalul la 10 puncte (ca în modele)
    const speta = pick(PP.spete.filter((s) => s.full));
    const need = 10 - 3 - speta.pts;
    const th = PP.theory;
    const combos = [];
    for (let i = 0; i < th.length; i++) for (let j = i + 1; j < th.length; j++) {
      const a = th[i], b = th[j];
      if (Math.abs(a.pts + b.pts - need) < 1e-9 && a.exam !== b.exam) combos.push([a.id, b.id]);
    }
    const teorie = combos.length ? pick(combos) : [pick(th).id];
    return { grile, teorie, speta: speta.id };
  }

  function simulationStart() {
    setTitle('Simulare examen', '#/');
    const cur = exam && !exam.done ? exam : null;
    render(`
      <section class="panel">
        <h2>Simulare examen</h2>
        <p>Structura urmează modelele de examen (2024–2026):</p>
        <ul>
          <li><b>I. Grile</b> – 6 × 0,5 p, câte o grilă din fiecare parte a materiei: principii/izvoare, legea penală în timp, legea penală în spațiu, infracțiunea, cauzele justificative/de neimputabilitate, sancțiuni. Se alege una sau două variante; grila se punctează doar dacă e complet corectă.</li>
          <li><b>II. Subiecte teoretice</b> și <b>III. Speță</b> – subiecte oficiale din examene, combinate astfel încât totalul să fie 10 puncte.</li>
        </ul>
        <p class="muted">La final, grilele se corectează automat, iar la subiectele teoretice și speță îți autoevaluezi răspunsul bifând elementele din baremul oficial (punctajul se calculează ca în barem).</p>
        <label class="row"><input type="checkbox" id="usetimer"> Cronometru</label>
        <label class="row">Durată (minute): <input type="number" id="mins" value="60" min="10" max="240" inputmode="numeric"></label>
      </section>
      <div class="actions col">
        ${cur ? `<button class="btn primary" id="resume">Continuă lucrarea începută (${esc(cur.title)})</button>` : ''}
        <button class="btn ${cur ? '' : 'primary'}" id="new">Simulare nouă</button>
      </div>`);
    document.getElementById('new').onclick = () => {
      if (cur && !confirm('Renunți la lucrarea începută?')) return;
      const sim = buildSimulation();
      const useT = document.getElementById('usetimer').checked;
      const mins = Math.max(10, Math.min(240, +document.getElementById('mins').value || 60));
      startExam({ kind: 'sim', title: 'Simulare', ...sim, minutes: useT ? mins : 0 });
    };
    const r = document.getElementById('resume');
    if (r) r.onclick = () => { location.hash = '#/lucrare'; };
  }

  function modelsList() {
    setTitle('Modele de examen', '#/');
    const rows = PP.exams.map((e) => `<button class="tile" data-ex="${e.id}"><span class="ti">📄</span><span><b>${esc(e.title)}</b><small>${esc(e.note || '')}</small></span></button>`).join('');
    render(`<section class="panel"><p>Subiectele oficiale, exact în forma din examen, corectate după baremul oficial.</p></section><nav class="menu">${rows}</nav>`);
    $app.querySelectorAll('[data-ex]').forEach((b) => b.onclick = () => {
      const e = byId(PP.exams, b.dataset.ex);
      if (exam && !exam.done && !confirm('Ai o lucrare începută. Renunți la ea?')) return;
      startExam({ kind: 'model', title: e.title, grile: e.grile.filter((id) => Q(id)), teorie: e.teorie.filter((id) => T(id)), speta: S(e.speta) ? e.speta : null, minutes: 0 });
    });
  }

  function startExam(cfg) {
    cfg.grile = cfg.grile.filter((id) => Q(id));
    exam = { ...cfg, sel: {}, text: {}, marks: {}, done: false, started: Date.now() };
    LS.set('exam', exam);
    location.hash = '#/lucrare';
  }
  function saveExam() { LS.set('exam', exam); }

  function stopTimer() { clearInterval(timerInt); timerInt = null; $timer.hidden = true; }
  function runTimer() {
    stopTimer();
    if (!exam || exam.done || !exam.minutes) return;
    const end = exam.started + exam.minutes * 60000;
    const tick = () => {
      const left = Math.max(0, end - Date.now());
      const m = Math.floor(left / 60000), s = Math.floor((left % 60000) / 1000);
      $timer.textContent = `${m}:${String(s).padStart(2, '0')}`;
      $timer.classList.toggle('low', left < 5 * 60000);
      if (!left) { stopTimer(); alert('Timpul a expirat. Lucrarea se predă automat.'); submitExam(); }
    };
    $timer.hidden = false; tick(); timerInt = setInterval(tick, 1000);
  }

  const T = (id) => byId(PP.theory, id);
  const S = (id) => byId(PP.spete, id);

  function examMax(e) {
    let m = e.grile.length * 0.5;
    e.teorie.forEach((id) => { m += T(id).pts; });
    if (e.speta) m += S(e.speta).pts;
    return m;
  }
  function examScore(e) {
    let g = 0;
    e.grile.forEach((id) => { if (sameSet(e.sel[id] || [], Q(id).ans)) g += 0.5; });
    const partScore = (key, item) => {
      let p = 0;
      item.slots.forEach((sl, i) => { if (e.marks[`${key}:${i}`]) p += sl.p; });
      return Math.min(p, item.pts);
    };
    let t = 0;
    e.teorie.forEach((id) => { t += partScore(id, T(id)); });
    let s = 0;
    if (e.speta) S(e.speta).reqs.forEach((r) => { s += partScore(`${e.speta}:${r.l}`, r); });
    return { g, t, s, total: g + t + s };
  }

  function slotsBlock(key, item) {
    const rows = item.slots.map((sl, i) => {
      const k = `${key}:${i}`;
      return `<label class="slot"><input type="checkbox" data-mark="${esc(k)}" ${exam.marks[k] ? 'checked' : ''}>
        <span>${esc(sl.t)}</span><b>${fmt(sl.p)} p</b></label>`;
    }).join('');
    const exm = (item.examples || []).map((g) => `<div class="exgroup"><b>${esc(g.h)}</b><ul>${g.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');
    return `<div class="barem">
      <h4>Barem oficial – bifează ce ai acoperit</h4>
      ${item.rules ? `<p class="rules">${esc(item.rules)}</p>` : ''}
      ${rows}
      ${exm ? `<details open><summary>Exemple din barem</summary>${exm}</details>` : ''}
      ${item.hint ? `<details><summary>Din materiale (nu face parte din barem)</summary><blockquote><span class="q">${esc(item.hint.t)}</span><cite>${esc(item.hint.r)}</cite></blockquote></details>` : ''}
      <p class="sub">Punctaj: <b data-sub="${esc(key)}">0</b> / ${fmt(item.pts)} p</p>
    </div>`;
  }

  function examScreen() {
    if (!exam) return simulationStart();
    setTitle(exam.kind === 'model' ? 'Model examen' : 'Simulare', exam.kind === 'model' ? '#/modele' : '#/simulare');
    const done = exam.done;
    const max = examMax(exam);
    const sc = examScore(exam);
    const grile = exam.grile.map((id, i) => {
      const q = Q(id);
      const sel = exam.sel[id] || [];
      let extra = '';
      if (done) {
        const ok = sameSet(sel, q.ans);
        extra = `<div class="verdict ${ok ? 'ok' : 'ko'}">${ok ? '✔ 0,5 p' : '✘ 0 p'}${sel.length ? ` – ai ales ${letters(sel.slice().sort())}` : ' – fără răspuns'}</div>${sourcesBlock(q)}`;
      }
      return questionCard(q, { sel, checked: done, num: `${i + 1}.`, name: id }) + extra;
    }).join('');
    const teorie = exam.teorie.map((id, i) => {
      const t = T(id);
      return `<article class="qcard">
        <div class="qmeta"><span class="qnum">${i + 1}.</span><span class="src">${esc(t.src)}</span></div>
        <div class="stem">${paras(t.text)} <b>(${fmt(t.pts)} p)</b></div>
        <textarea data-text="${esc(id)}" rows="6" placeholder="Scrie răspunsul aici (se salvează automat)…" ${done ? 'readonly' : ''}>${esc(exam.text[id] || '')}</textarea>
        ${done ? slotsBlock(id, t) : ''}
      </article>`;
    }).join('');
    let speta = '';
    if (exam.speta) {
      const s = S(exam.speta);
      const reqs = s.reqs.map((r) => {
        const key = `${s.id}:${r.l}`;
        return `<div class="req">
          <div class="stem"><p><b>${esc(r.l)})</b> ${esc(r.text)} <b>(${fmt(r.pts)} p)</b></p></div>
          <textarea data-text="${esc(key)}" rows="4" placeholder="Răspunsul tău…" ${done ? 'readonly' : ''}>${esc(exam.text[key] || '')}</textarea>
          ${done ? slotsBlock(key, r) : ''}
        </div>`;
      }).join('');
      speta = `<h3 class="sec">III. Speță (total ${fmt(s.pts)} puncte)</h3>
        <article class="qcard"><div class="qmeta"><span class="src">${esc(s.src)}</span></div>
        <div class="stem facts">${paras(s.facts)}</div>
        ${s.ask ? `<p class="ask">${esc(s.ask)}</p>` : ''}
        ${reqs}
        ${s.laws ? `<details class="laws"><summary>Texte de lege pentru speță</summary>${paras(s.laws)}</details>` : ''}
        </article>`;
    }
    const tPts = exam.teorie.reduce((a, id) => a + T(id).pts, 0);
    render(`
      <section class="panel exam-head">
        <h2>Examen – Drept penal partea generală I</h2>
        <p class="muted">${esc(exam.title)} · Total ${fmt(max)} puncte</p>
        ${done ? `<div class="score"><span>Grile: <b>${fmt(sc.g)}</b>/${fmt(exam.grile.length * 0.5)}</span><span>Teorie: <b>${fmt(sc.t)}</b>/${fmt(tPts)}</span><span>Speță: <b>${fmt(sc.s)}</b>/${fmt(exam.speta ? S(exam.speta).pts : 0)}</span><span class="tot">Total: <b id="tot">${fmt(sc.total)}</b> / ${fmt(max)}</span></div>
        <p class="muted">Bifează în baremul de la fiecare subiect elementele pe care le-ai acoperit corect în răspunsul tău; totalul se actualizează automat.</p>` : ''}
      </section>
      <h3 class="sec">I. Grile (${exam.grile.length} × 0,5 p = ${fmt(exam.grile.length * 0.5)} puncte) – alegeți una sau două variante corecte.</h3>
      ${grile}
      ${exam.teorie.length ? `<h3 class="sec">II. Subiecte teoretice (total ${fmt(tPts)} puncte)</h3>${teorie}` : ''}
      ${speta}
      <div class="sticky-actions">
        ${done
          ? `<button class="btn" id="finish">Salvează și închide</button>`
          : `<button class="btn primary" id="submit">Predă lucrarea</button>`}
      </div>`);

    $app.querySelectorAll('.opt').forEach((b) => b.onclick = () => {
      const id = b.dataset.name, i = +b.dataset.opt;
      const s = exam.sel[id] || [];
      exam.sel[id] = s.includes(i) ? s.filter((x) => x !== i) : [...s, i];
      b.classList.toggle('sel'); saveExam();
    });
    $app.querySelectorAll('textarea[data-text]').forEach((ta) => ta.oninput = () => { exam.text[ta.dataset.text] = ta.value; saveExam(); });
    const updSubs = () => {
      $app.querySelectorAll('[data-sub]').forEach((el) => {
        const key = el.dataset.sub;
        let item = T(key);
        if (!item) { const [sid, l] = [key.slice(0, key.lastIndexOf(':')), key.slice(key.lastIndexOf(':') + 1)]; item = S(sid).reqs.find((r) => r.l === l); }
        let p = 0; item.slots.forEach((sl, i) => { if (exam.marks[`${key}:${i}`]) p += sl.p; });
        el.textContent = fmt(Math.min(p, item.pts));
      });
      const t = document.getElementById('tot'); if (t) t.textContent = fmt(examScore(exam).total);
      const parts = $app.querySelectorAll('.score b');
      if (parts.length >= 3) { const s2 = examScore(exam); parts[0].textContent = fmt(s2.g); parts[1].textContent = fmt(s2.t); parts[2].textContent = fmt(s2.s); }
    };
    $app.querySelectorAll('[data-mark]').forEach((c) => c.onchange = () => { exam.marks[c.dataset.mark] = c.checked; saveExam(); updSubs(); });
    updSubs();
    const sub = document.getElementById('submit');
    if (sub) sub.onclick = () => {
      const unanswered = exam.grile.filter((id) => !(exam.sel[id] || []).length).length;
      if (!confirm(unanswered ? `Ai ${unanswered} grile fără răspuns. Predai lucrarea?` : 'Predai lucrarea? După predare vezi baremul.')) return;
      submitExam();
    };
    const fin = document.getElementById('finish');
    if (fin) fin.onclick = () => {
      const sc2 = examScore(exam);
      const hist = LS.get('simhist', []);
      hist.push({ t: Date.now(), title: exam.title, score: sc2.total, max });
      LS.set('simhist', hist.slice(-50));
      exam = null; LS.del('exam');
      location.hash = '#/';
    };
    if (!done) runTimer(); else stopTimer();
  }

  function submitExam() {
    exam.done = true;
    exam.grile.forEach((id) => record(id, sameSet(exam.sel[id] || [], Q(id).ans)));
    saveExam(); stopTimer();
    examScreen(); window.scrollTo(0, 0);
  }

  function about() {
    setTitle('Surse și corectare', '#/');
    const nSem = PP.questions.filter((q) => !q.exam).length;
    const nEx = PP.questions.filter((q) => q.exam).length;
    render(`<section class="panel prose">
      <h2>Surse</h2>
      <ul>
        <li><b>Grile pe capitole</b> (${nSem}): <i>Drept penal. Partea generală. Caiet de seminar</i>, ed. a 3-a, Ed. Hamangiu, 2025 – secțiunile „Întrebări recapitulative”; răspunsul corect este cel din secțiunea „Răspunsuri” a fiecărui capitol.</li>
        <li><b>Grile de examen</b> (${nEx}), <b>subiecte teoretice</b> și <b>spețe</b>: subiectele de examen IF PG1 (sept. 2024, ian. 2025, sept. 2025, ian. 2026, sept. 2026), cu răspunsurile și punctajele din baremele oficiale. Pentru grilele din ian. 2026 (al căror barem complet nu este disponibil) s-au folosit doar răspunsurile marcate „Barem oficial” în documentul „Barem &amp; Răspunsuri”.</li>
        <li><b>Excluse intenționat:</b> grilele din caiet a căror cheie contrazice manualul sau un barem oficial, cele cu răspuns redactat (nu literă) și testele fără barem oficial (sept. 2023, dec. 2024).</li>
        <li><b>Explicațiile</b> sunt citate din C. Mitrache, Cr. Mitrache, <i>Drept penal român. Partea generală</i>, ed. a VI-a, Universul Juridic, 2025 (cu indicarea paginii) sau din textele de lege redate în materiale.</li>
      </ul>
      <h2>Corectare</h2>
      <ul>
        <li>Grile: 0,5 p, acordat doar dacă ai ales exact variantele corecte (una sau două), fără punctaj parțial.</li>
        <li>Subiecte teoretice și spețe: punctajul se acordă pe elementele din baremul oficial. Respectă regulile din barem (ex.: „se punctează doar primele două asemănări”; „dacă se scriu două principii, nu se acordă punctajul”).</li>
      </ul>
      <p class="muted">Progresul se salvează doar local, în browser.</p>
      <button class="btn" id="reset">Șterge progresul</button>
    </section>`);
    document.getElementById('reset').onclick = () => {
      if (!confirm('Ștergi toate statisticile și lucrările salvate?')) return;
      Object.keys(localStorage).filter((k) => k.startsWith('pp:')).forEach((k) => localStorage.removeItem(k));
      location.reload();
    };
  }

  /* ---------- router ---------- */
  function route() {
    const h = location.hash.replace(/^#\/?/, '');
    const [a, b] = h.split('/');
    if (a !== 'lucrare') stopTimer();
    switch (a) {
      case '': return home();
      case 'capitole': return chaptersList();
      case 'capitol': return chapterStart(b);
      case 'quiz': return quizScreen();
      case 'greseli': return mistakes();
      case 'simulare': return simulationStart();
      case 'modele': return modelsList();
      case 'lucrare': return examScreen();
      case 'despre': return about();
      default: return home();
    }
  }
  window.addEventListener('hashchange', route);
  route();
})();
