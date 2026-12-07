/* Deutschtraining · Klasse 6 — Oberfläche (Router, Ansichten, Aufgaben-Komponenten).
 * Daten: window.DK6Data · Prüfung: window.DK6Check · Speicher: window.DK6Store
 * Kein Netzwerkzugriff. Inhalte aus den Datendateien sind eigene, vertrauenswürdige HTML-Schnipsel;
 * alles, was aus dem Speicher oder einem Import kommt, wird mit esc() maskiert. */
(function () {
  'use strict';
  var D = window.DK6Data, C = window.DK6Check;
  var app = document.getElementById('app');
  var nav = document.getElementById('nav');

  /* ---------- Speicher ---------- */
  var memoryOnly = false;
  function pickStorage() {
    try {
      var ls = window.localStorage, k = '__dk6_test__';
      ls.setItem(k, '1'); ls.removeItem(k);
      return ls;
    } catch (e) {
      memoryOnly = true;
      var m = {};
      return { getItem: function (k) { return k in m ? m[k] : null; }, setItem: function (k, v) { m[k] = String(v); }, removeItem: function (k) { delete m[k]; } };
    }
  }
  var S = window.DK6Store.create(pickStorage(), {
    dispatch: function (rec) { document.dispatchEvent(new CustomEvent('deutsch-klasse6:result', { detail: rec })); }
  });

  /* ---------- Verzeichnisse ---------- */
  var lessonById = {}, taskByQid = {}, moduleBySlug = {}, textById = {}, writingById = {}, oralById = {}, listenById = {}, examById = {};
  D.modules.sort(function (a, b) { return a.n - b.n; });
  D.modules.forEach(function (m) { moduleBySlug[m.slug] = m; m.lessons = []; });
  D.lessons.forEach(function (l) { lessonById[l.id] = l; moduleBySlug[l.slug].lessons.push(l); l.sets.forEach(function (s) { s.tasks.forEach(function (t) { taskByQid[t.qid] = t; t.lesson = l; t.set = s.id; }); }); });
  D.texts.forEach(function (t) { textById[t.id] = t; t.questions.forEach(function (q) { taskByQid[q.qid] = q; }); });
  D.listening.forEach(function (h) { listenById[h.id] = h; h.questions.forEach(function (q) { taskByQid[q.qid] = q; }); });
  D.exams.forEach(function (e) { e.kind = 'exam'; examById[e.id] = e; e.tasks.forEach(function (q) { taskByQid[q.qid] = q; }); });
  D.mastery.forEach(function (e) { e.kind = 'mastery_check'; examById[e.id] = e; e.tasks.forEach(function (q) { taskByQid[q.qid] = q; }); });
  D.writing.forEach(function (w) { writingById[w.id] = w; });
  D.oral.forEach(function (o) { oralById[o.id] = o; });
  var lessonOrder = [];
  D.modules.forEach(function (m) { m.lessons.sort(function (a, b) { return a.n - b.n; }); lessonOrder = lessonOrder.concat(m.lessons); });

  function skillOf(qid) { var t = taskByQid[qid]; return t ? t.skill : null; }
  function describe(qid, v) { var t = taskByQid[qid]; return t ? C.describeAnswer(t, v) : null; }
  function unitTitle(id) {
    if (lessonById[id]) return lessonById[id].title;
    if (textById[id]) return 'Lesen: ' + textById[id].title;
    if (listenById[id]) return 'Zuhören: ' + listenById[id].title;
    if (examById[id]) return examById[id].title;
    return 'Unbekannte Einheit';
  }

  /* ---------- Hilfen ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function fmtDate(iso) { if (!iso) return ''; var d = new Date(iso); return isNaN(d) ? '' : d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' }); }
  function fmtTime(iso) { var d = new Date(iso); return isNaN(d) ? '' : d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }); }
  var toastTimer;
  function toast(msg) { var t = $('#toast'); t.textContent = msg; clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.textContent = ''; }, 3500); }
  function saveFailed(r) { return r && r.ok === false; }
  function warnSave(r) { if (saveFailed(r)) toast(r.error === 'quota' ? 'Nicht gespeichert: Der Speicher ist voll.' : 'Nicht gespeichert: Der Speicher ist gesperrt.'); }
  var IC = {
    ok: '<svg class="ic check-anim" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor" opacity=".15"/><path d="M6.5 12.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    no: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor" opacity=".15"/><path d="M8 8l8 8M16 8l-8 8" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    info: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor" opacity=".15"/><path d="M12 11v6M12 7.5v.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>'
  };
  var NAV = [
    ['start', 'Start', '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'],
    ['lernen', 'Lernen', '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M8 7h7"/>'],
    ['ueben', 'Üben', '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>'],
    ['wiederholen', 'Wieder\u00ADholen', '<path d="M20 11a8 8 0 0 0-14-5l-2 2M4 13a8 8 0 0 0 14 5l2-2"/><path d="M4 4v4h4M20 20v-4h-4"/>'],
    ['klassenarbeit', 'Klassen\u00ADarbeit', '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>'],
    ['fortschritt', 'Fort\u00ADschritt', '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>']
  ];

  /* ---------- Auswertung aus Ereignissen ---------- */
  function events() { return S.get().events; }
  function eventsFor(unit, mode) { return events().filter(function (e) { return e.unit_id === unit && (!mode || e.mode === mode); }); }
  function lessonStatus(l) {
    var ev = eventsFor(l.id).filter(function (e) { return e.mode === 'practice' || e.mode === 'review'; });
    var best = 0;
    ev.forEach(function (e) { best = Math.max(best, e.first_try_correct_count / e.planned_task_count); });
    var sets = {};
    ev.forEach(function (e) { if (e.mode === 'practice' && e.evidence[0]) sets[taskByQid[e.evidence[0].question_id] ? taskByQid[e.evidence[0].question_id].set : '?'] = true; });
    return { done: ev.length > 0, count: ev.length, best: best, sets: sets };
  }
  function moduleProgress(m) {
    var n = m.lessons.filter(function (l) { return lessonStatus(l).done; }).length;
    return n / m.lessons.length;
  }
  function findOpenAttempt(kind, unit, mode) { return S.findOpen(kind, unit, mode); }
  function nextStep() {
    var st = S.get();
    var open = Object.keys(st.open_attempts).map(function (k) { return st.open_attempts[k]; })
      .filter(function (a) { return a.kind === 'lesson' && a.mode === 'practice' && lessonById[a.unit_id]; })
      .sort(function (a, b) { return a.started_at < b.started_at ? 1 : -1; })[0];
    if (open) return { kind: 'resume', lesson: lessonById[open.unit_id], href: '#lektion/' + open.unit_id, label: 'Weitermachen: ' + lessonById[open.unit_id].title };
    var due = S.dueSkills().filter(function (k) { return lessonById[k]; });
    if (due.length) return { kind: 'review', lesson: lessonById[due[0]], href: '#wiederholen', label: 'Wiederholen: ' + lessonById[due[0]].title };
    for (var i = 0; i < lessonOrder.length; i++) if (!lessonStatus(lessonOrder[i]).done) return { kind: 'new', lesson: lessonOrder[i], href: '#lektion/' + lessonOrder[i].id, label: 'Neue Lektion: ' + lessonOrder[i].title };
    return { kind: 'all', lesson: null, href: '#klassenarbeit', label: 'Alle Lektionen geschafft – teste dich mit einer Probe-Klassenarbeit' };
  }

  /* ============================================================
     AUFGABEN-KOMPONENTEN
     render(task, el, {seed, value, onChange, idp}) → {get, lock, showSolution, focus}
     ============================================================ */
  var uid = 0;
  var Comp = {
    render: function (task, el, o) {
      o = o || {};
      var f = Comp[task.type];
      return f(task, el, o, 'f' + (++uid));
    },
    mc: function (task, el, o, id) {
      var order = C.shuffledIndices(task.options.length, o.seed || task.qid);
      var val = typeof o.value === 'number' ? o.value : null;
      el.innerHTML = '<div class="opts" role="radiogroup" aria-label="Antwortmöglichkeiten">' + order.map(function (i) {
        return '<button type="button" class="opt" role="radio" aria-checked="' + (val === i) + '" data-i="' + i + '">' + task.options[i] + '</button>';
      }).join('') + '</div>';
      el.addEventListener('click', function (ev) {
        var b = ev.target.closest('.opt'); if (!b || b.disabled) return;
        val = Number(b.getAttribute('data-i'));
        $$('.opt', el).forEach(function (x) { x.setAttribute('aria-checked', String(x === b)); });
        if (o.onChange) o.onChange(val);
      });
      return {
        get: function () { return val; },
        lock: function (on) { $$('.opt', el).forEach(function (b) { b.disabled = on !== false; }); },
        showSolution: function () { $$('.opt', el).forEach(function (b) { var i = Number(b.getAttribute('data-i')); if (i === task.answer) b.classList.add('is-right'); else if (i === val) b.classList.add('is-wrong'); }); },
        focus: function () { var b = $('.opt', el); if (b) b.focus(); }
      };
    },
    input: function (task, el, o, id) {
      var strict = task.mode === 'strict';
      el.innerHTML = '<div class="field"><label for="' + id + '">Deine Antwort</label>' +
        '<input type="text" id="' + id + '" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done">' +
        '<div class="chars" role="group" aria-label="Sonderzeichen einfügen">' + ['ä', 'ö', 'ü', 'Ä', 'Ö', 'Ü', 'ß', '„', '“'].map(function (c) { return '<button type="button" data-c="' + c + '" aria-label="' + c + ' einfügen">' + c + '</button>'; }).join('') + '</div>' +
        (strict ? '<p class="small muted">Rechtschreibaufgabe: Groß- und Kleinschreibung, ä/ö/ü/ß und Satzzeichen zählen.</p>' : '') + '</div>';
      var inp = $('input', el);
      if (typeof o.value === 'string') inp.value = o.value;
      inp.addEventListener('input', function () { if (o.onChange) o.onChange(inp.value); });
      inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' && o.onEnter) { ev.preventDefault(); o.onEnter(); } });
      el.addEventListener('click', function (ev) {
        var b = ev.target.closest('[data-c]'); if (!b || inp.disabled) return;
        var s = inp.selectionStart || inp.value.length, e = inp.selectionEnd || s;
        inp.value = inp.value.slice(0, s) + b.getAttribute('data-c') + inp.value.slice(e);
        inp.focus(); inp.setSelectionRange(s + 1, s + 1);
        if (o.onChange) o.onChange(inp.value);
      });
      return {
        get: function () { return inp.value; },
        lock: function (on) { inp.disabled = on !== false; $$('.chars button', el).forEach(function (b) { b.disabled = on !== false; }); },
        showSolution: function () {}, focus: function () { inp.focus(); }
      };
    },
    order: function (task, el, o) {
      var pool = C.shuffledIndices(task.parts.length, o.seed || task.qid);
      var chosen = Array.isArray(o.value) ? o.value.slice() : [];
      var locked = false;
      function draw() {
        el.innerHTML = '<p class="small muted">Tippe die Bausteine in der richtigen Reihenfolge an. Tippe oben auf einen Baustein, um ihn zurückzulegen.</p>' +
          '<div class="tiles answer" aria-label="Deine Reihenfolge">' + (chosen.length ? chosen.map(function (i, k) { return '<button type="button" class="tile" data-k="' + k + '" aria-label="' + esc(task.parts[i].replace(/<[^>]+>/g, '')) + ' entfernen">' + task.parts[i] + '</button>'; }).join('') : '<span class="ph">Hier entsteht deine Lösung</span>') + '</div>' +
          '<div class="tiles pool" aria-label="Bausteine">' + pool.filter(function (i) { return chosen.indexOf(i) < 0; }).map(function (i) { return '<button type="button" class="tile" data-i="' + i + '">' + task.parts[i] + '</button>'; }).join('') + '</div>' +
          (chosen.length ? '<button type="button" class="linkbtn" data-reset>Alles zurücklegen</button>' : '');
        if (locked) $$('button', el).forEach(function (b) { b.disabled = true; });
      }
      el.addEventListener('click', function (ev) {
        if (locked) return;
        var b = ev.target.closest('button'); if (!b) return;
        if (b.hasAttribute('data-reset')) chosen = [];
        else if (b.hasAttribute('data-i')) chosen.push(Number(b.getAttribute('data-i')));
        else if (b.hasAttribute('data-k')) chosen.splice(Number(b.getAttribute('data-k')), 1);
        draw();
        var first = $('.tiles.pool .tile', el) || $('.tiles.answer .tile', el); if (first) first.focus();
        if (o.onChange) o.onChange(chosen.length === task.parts.length ? chosen.slice() : (chosen.length ? chosen.slice() : null));
      });
      draw();
      return { get: function () { return chosen.length === task.parts.length ? chosen.slice() : (chosen.length ? chosen.slice() : null); }, lock: function (on) { locked = on !== false; draw(); }, showSolution: function () {}, focus: function () { var b = $('.tile', el); if (b) b.focus(); } };
    },
    match: function (task, el, o, id) {
      var right = C.shuffledIndices(task.pairs.length, (o.seed || task.qid) + 'r');
      var val = Array.isArray(o.value) ? o.value.slice() : task.pairs.map(function () { return ''; });
      el.innerHTML = task.pairs.map(function (p, i) {
        return '<div class="matchrow"><label for="' + id + '-' + i + '">' + p[0] + '</label><select id="' + id + '-' + i + '" data-i="' + i + '"><option value="">– bitte wählen –</option>' +
          right.map(function (r) { return '<option value="' + r + '"' + (String(val[i]) === String(r) ? ' selected' : '') + '>' + esc(task.pairs[r][1].replace(/<[^>]+>/g, '')) + '</option>'; }).join('') + '</select></div>';
      }).join('');
      el.addEventListener('change', function (ev) {
        var s = ev.target.closest('select'); if (!s) return;
        val[Number(s.getAttribute('data-i'))] = s.value === '' ? '' : Number(s.value);
        if (o.onChange) o.onChange(val.slice());
      });
      return { get: function () { return val.slice(); }, lock: function (on) { $$('select', el).forEach(function (s) { s.disabled = on !== false; }); }, showSolution: function () {}, focus: function () { var s = $('select', el); if (s) s.focus(); } };
    },
    mark: function (task, el, o) {
      var words = task.sentence.split(' ');
      var sel = Array.isArray(o.value) ? o.value.slice() : [];
      el.innerHTML = '<p class="small muted">Tippe die passenden Wörter an. Nochmal tippen hebt die Markierung auf.</p><div class="words">' + words.map(function (w, i) {
        return '<button type="button" class="word" data-i="' + i + '" aria-pressed="' + (sel.indexOf(i) >= 0) + '">' + esc(w) + '</button>';
      }).join('') + '</div>';
      el.addEventListener('click', function (ev) {
        var b = ev.target.closest('.word'); if (!b || b.disabled) return;
        var i = Number(b.getAttribute('data-i')), k = sel.indexOf(i);
        if (k >= 0) sel.splice(k, 1); else sel.push(i);
        b.setAttribute('aria-pressed', String(k < 0));
        if (o.onChange) o.onChange(sel.length ? sel.slice() : null);
      });
      return { get: function () { return sel.length ? sel.slice() : null; }, lock: function (on) { $$('.word', el).forEach(function (b) { b.disabled = on !== false; }); }, showSolution: function () {}, focus: function () { var b = $('.word', el); if (b) b.focus(); } };
    }
  };

  /* ============================================================
     ÜBUNGSLAUF (Lektion, Wiederholung, Lesetext, Zuhören)
     ============================================================ */
  function runner(host, cfg) {
    // cfg: {kind:'lesson', mode, unit_id, tasks:[task], back, backLabel, rule, onSummaryExtra}
    var att = findOpenAttempt('lesson', cfg.unit_id, cfg.mode);
    if (att && cfg.freshSet && att.tasks[0].question_id !== cfg.tasks[0].qid) { S.discardAttempt(att.attempt_id); att = null; }
    if (!att) {
      var r = S.startAttempt({ kind: 'lesson', mode: cfg.mode, unit_id: cfg.unit_id, material_version: D.MATERIAL_VERSION, tasks: cfg.tasks.map(function (t) { return { question_id: t.qid, variant_id: t.variant }; }) });
      att = r.attempt; warnSave(r);
    }
    var tasks = att.tasks.map(function (t) { return taskByQid[t.question_id]; });
    var idx = tasks.findIndex(function (t) { return !att.answers[t.qid]; });
    if (idx < 0) idx = tasks.length; // alles beantwortet → Abschluss

    function dotClass(i) {
      var a = att.answers[tasks[i].qid];
      if (!a) return i === idx ? 'dot cur' : 'dot';
      return 'dot ' + (a.status === 'first_correct' ? 'ok' : a.status === 'corrected' ? 'fix' : 'no') + (i === idx ? ' cur' : '');
    }
    function dotLabel(i) {
      var a = att.answers[tasks[i].qid];
      var s = !a ? 'offen' : a.status === 'first_correct' ? 'beim ersten Versuch richtig' : a.status === 'corrected' ? 'nach Korrektur richtig' : a.status === 'solution_shown' ? 'Lösung angesehen' : 'noch nicht richtig';
      return 'Aufgabe ' + (i + 1) + ': ' + s;
    }
    function dots() { return '<ol class="dots" aria-label="Fortschritt">' + tasks.map(function (t, i) { return '<li class="' + dotClass(i) + '" aria-label="' + dotLabel(i) + '">' + (i + 1) + '</li>'; }).join('') + '</ol>'; }

    function showTask() {
      if (idx >= tasks.length) return showFinish();
      var t = tasks[idx], qid = t.qid, busy = false;
      var ans = att.answers[qid];
      host.innerHTML = dots() + '<section class="card task" aria-labelledby="tp" data-qid="' + qid + '"><p class="kicker">Aufgabe ' + (idx + 1) + ' von ' + tasks.length + '</p>' +
        '<div class="prompt" id="tp">' + t.prompt + '</div><div class="mount"></div><div class="msg" role="alert"></div><div class="hint-slot"></div>' +
        '<div class="fb-slot" aria-live="polite"></div><div class="actions"></div></section>';
      var comp = Comp.render(t, $('.mount', host), { seed: att.seed + qid, value: ans ? ans.last : undefined, onEnter: function () { var b = $('[data-act=check]', host); if (b && !b.disabled) b.click(); } });
      var actions = $('.actions', host), fb = $('.fb-slot', host), msg = $('.msg', host);

      function phaseAnswer(retry) {
        actions.innerHTML = '<button class="btn" data-act="check">' + (retry ? 'Nochmal prüfen' : 'Prüfen') + '</button>' +
          (!retry && (t.hint || cfg.rule) && !att.hints[qid] ? '<button class="btn ghost" data-act="hint">Hinweis</button>' : '');
        comp.lock(false);
      }
      function phaseWrong() {
        comp.lock(true);
        fb.innerHTML = '<div class="fb no"><h3>' + IC.no + 'Noch nicht richtig.</h3><p>' + (att.hints[qid] ? 'Lies den Hinweis oben noch einmal genau.' : esc(stripTags(t.hint || 'Lies die Aufgabe noch einmal genau.'))) + '</p>' +
          (cfg.rule ? '<p class="small"><b>Regel:</b> ' + esc(cfg.rule) + '</p>' : '') + '</div>';
        actions.innerHTML = '<button class="btn" data-act="retry">Nochmal versuchen</button><button class="btn ghost" data-act="solution">Lösung zeigen</button><button class="btn ghost" data-act="next">Weiter</button>';
      }
      function phaseDone(status) {
        comp.lock(true);
        if (status === 'solution_shown' || status === 'first_wrong') comp.showSolution();
        var good = status === 'first_correct' || status === 'corrected';
        var head = status === 'first_correct' ? 'Richtig!' : status === 'corrected' ? 'Jetzt stimmt’s!' : 'So ist es richtig:';
        fb.innerHTML = '<div class="fb ' + (good ? 'ok' : 'info') + '"><h3>' + (good ? IC.ok : IC.info) + esc(head) + '</h3>' +
          (good ? '' : '<p><b>Lösung:</b> ' + esc(stripTags(C.solutionText(t))) + '</p>') + '<p>' + t.explain + '</p>' +
          (!good && partner(t) ? '<button class="btn soft" data-act="similar">Ähnliche Aufgabe üben</button><div class="similar-slot"></div>' : '') + '</div>';
        actions.innerHTML = '<button class="btn" data-act="next">' + (idx === tasks.length - 1 ? 'Zur Auswertung' : 'Weiter') + '</button>';
      }

      if (!ans) phaseAnswer(false);
      else if (ans.status === 'first_wrong') phaseWrong();
      else phaseDone(ans.status);
      if (att.hints[qid]) showHint();

      function showHint() { $('.hint-slot', host).innerHTML = '<div class="hintbox"><b>Hinweis:</b> ' + (t.hint || esc(cfg.rule)) + '</div>'; }

      host.onclick = function (ev) {
        var b = ev.target.closest('[data-act]'); if (!b || busy) return;
        var act = b.getAttribute('data-act');
        msg.textContent = '';
        if (act === 'hint') { b.remove(); warnSave(S.markHint(att.attempt_id, qid)); showHint(); return; }
        if (act === 'check') {
          var v = comp.get();
          var g = C.grade(t, v);
          if (g === null) { msg.textContent = t.type === 'order' ? 'Lege zuerst alle Bausteine in eine Reihenfolge.' : t.type === 'match' ? 'Wähle bitte für jede Zeile eine Antwort.' : 'Bitte gib zuerst eine Antwort.'; return; }
          busy = true; b.disabled = true;
          var first = !att.answers[qid];
          warnSave(S.recordAnswer(att.attempt_id, qid, v, g));
          att = S.getAttempt(att.attempt_id) || att;
          var st = att.answers[qid].status;
          if (g) phaseDone(st);
          else if (first) phaseWrong();
          else { phaseWrong(); fb.querySelector('h3').lastChild.textContent = 'Leider noch nicht.'; }
          $('.dots', host).outerHTML = dots();
          busy = false;
          var f = $('.fb', host); if (f) f.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          return;
        }
        if (act === 'retry') { fb.innerHTML = ''; phaseAnswer(true); comp.focus(); return; }
        if (act === 'solution') { warnSave(S.recordAnswer(att.attempt_id, qid, null, false, { solutionShown: true })); att = S.getAttempt(att.attempt_id) || att; phaseDone('solution_shown'); $('.dots', host).outerHTML = dots(); return; }
        if (act === 'similar') { b.remove(); similar(t, $('.similar-slot', host)); return; }
        if (act === 'next') { busy = true; idx = tasks.findIndex(function (x) { return !att.answers[x.qid]; }); if (idx < 0) idx = tasks.length; showTask(); app.focus({ preventScroll: true }); window.scrollTo(0, host.offsetTop - 80); }
      };
    }

    function showFinish() {
      var n = tasks.length, answered = S.answeredCount(att);
      host.innerHTML = dots() + '<section class="card"><h2>Alle Aufgaben bearbeitet</h2><p>Du hast ' + answered + ' von ' + n + ' Aufgaben beantwortet. Speichere jetzt dein Ergebnis.</p>' +
        '<div class="actions"><button class="btn big" data-act="finish">Abschließen und speichern</button></div><div class="msg" role="alert"></div></section>';
      host.onclick = function (ev) {
        var b = ev.target.closest('[data-act=finish]'); if (!b || b.disabled) return;
        b.disabled = true;
        var res = S.completeAttempt(att.attempt_id, describe, skillOf);
        if (!res.ok) {
          b.disabled = false;
          $('.msg', host).textContent = res.error === 'incomplete' ? 'Es fehlen noch ' + res.missing + ' Antworten.' : 'Speichern fehlgeschlagen (Speicher voll oder gesperrt). Dein Ergebnis ist noch nicht gesichert.';
          return;
        }
        showSummary(res.record);
      };
    }

    function showSummary(rec) {
      var corr = rec.evidence.filter(function (e) { return e.final_status === 'corrected'; }).length;
      var shown = rec.evidence.filter(function (e) { return e.final_status === 'solution_shown' || e.final_status === 'first_wrong'; }).length;
      var wrongSkills = {};
      rec.evidence.forEach(function (e) { if (!e.first_try_correct && skillOf(e.question_id)) wrongSkills[skillOf(e.question_id)] = true; });
      var ws = Object.keys(wrongSkills).filter(function (k) { return lessonById[k]; });
      var firstTime = cfg.mode === 'practice' && eventsFor(cfg.unit_id, 'practice').length === 1;
      host.innerHTML = '<section class="card"><p class="kicker">' + (rec.completed ? 'Gespeichert ✓ · ' + fmtDate(rec.completed_at) + ', ' + fmtTime(rec.completed_at) + ' Uhr' : '') + '</p>' +
        '<h2>Geschafft!</h2><div class="stats"><div class="stat"><b>' + rec.first_try_correct_count + ' / ' + rec.planned_task_count + '</b><span>beim ersten Versuch richtig</span></div>' +
        '<div class="stat"><b>' + corr + '</b><span>selbst korrigiert</span></div><div class="stat"><b>' + rec.hints_count + '</b><span>Hinweise genutzt</span></div></div>' +
        (shown ? '<p class="small muted" style="margin-top:10px">Bei ' + shown + ' Aufgabe(n) hast du die Lösung angesehen oder bist weitergegangen.</p>' : '') +
        (ws.length ? '<div class="fb info"><h3>' + IC.info + 'Zum Wiederholen vorgemerkt</h3><p>' + ws.map(function (k) { return esc(lessonById[k].title); }).join(', ') + ' – du findest das unter <a href="#wiederholen">Wiederholen</a>.</p></div>' : '<div class="fb ok"><h3>' + IC.ok + 'Alles beim ersten Versuch richtig!</h3></div>') +
        (firstTime && cfg.rule ? '<div class="rulecard" style="margin-top:16px"><p class="kicker">Neue Regelkarte für dein Regelheft</p><p><b>' + esc(cfg.title) + '</b><br>' + esc(cfg.rule) + '</p></div>' : '') +
        (cfg.mode === 'review' ? '<p style="margin-top:12px">' + reviewNote(cfg.unit_id) + '</p>' : '') +
        '<div class="actions">' + (cfg.again ? '<a class="btn" href="' + cfg.again.href + '">' + esc(cfg.again.label) + '</a>' : '') + '<a class="btn ghost" href="' + cfg.back + '">' + esc(cfg.backLabel || 'Zurück') + '</a><a class="btn ghost" href="#start">Start</a></div></section>';
      host.onclick = null;
      refreshNav();
    }
    showTask();
  }

  function stripTags(s) { return String(s).replace(/<[^>]+>/g, ''); }
  function partner(t) {
    if (!t.lesson) return null;
    var n = Number(t.qid.slice(-2)), m = n <= 5 ? n + 5 : n - 5;
    return taskByQid[t.lesson.id + '.question' + String(m).padStart(2, '0')] || null;
  }
  // Zusatzaufgabe zum gleichen Lernziel (wird nicht gezählt)
  function similar(t, slot) {
    var p = partner(t); if (!p) return;
    slot.innerHTML = '<div class="similar"><p class="kicker">Zusatzaufgabe (wird nicht gezählt)</p><div class="prompt">' + p.prompt + '</div><div class="m2"></div><div class="actions"><button class="btn soft" data-sim="check">Prüfen</button></div><div class="r2" aria-live="polite"></div></div>';
    var comp = Comp.render(p, $('.m2', slot), { seed: 'sim' + p.qid });
    $('[data-sim=check]', slot).addEventListener('click', function (ev) {
      ev.stopPropagation();
      var g = C.grade(p, comp.get());
      var r = $('.r2', slot);
      if (g === null) { r.innerHTML = '<p class="msg">Bitte gib zuerst eine Antwort.</p>'; return; }
      r.innerHTML = g ? '<div class="result ok">' + IC.ok + 'Richtig! ' + '</div><p>' + p.explain + '</p>' : '<div class="result no">' + IC.no + 'Noch nicht. Lösung: ' + esc(stripTags(C.solutionText(p))) + '</div><p>' + p.explain + '</p>';
      if (!g) comp.showSolution();
      comp.lock(true); ev.target.remove();
    });
  }
  function reviewNote(skill) {
    var s = S.get().skills[skill];
    if (!s) return '';
    if (s.done) return 'Super: Diese Lektion ist fertig wiederholt.';
    if (s.due && Date.parse(s.due) > Date.now()) return 'Nächste Wiederholung ab ' + fmtDate(s.due) + '.';
    return 'Mindestens 4 von 5 beim ersten Versuch richtig bringen dich zur nächsten Wiederholungsstufe.';
  }

  /* ============================================================
     ANSICHTEN
     ============================================================ */
  function banner() {
    var p = S.loadProblem();
    if (memoryOnly || p === 'unavailable') return '<div class="banner" role="alert">Speichern ist in diesem Browser nicht möglich (z. B. privater Modus). Dein Fortschritt geht beim Schließen verloren.</div>';
    if (p === 'corrupt') return '<div class="banner" role="alert">Die gespeicherten Daten waren beschädigt. Eine Kopie wurde aufbewahrt; es wurde mit einem leeren Stand begonnen.</div>';
    return '';
  }

  function viewStart() {
    var ns = nextStep(), done = lessonOrder.filter(function (l) { return lessonStatus(l).done; }).length;
    var due = S.dueSkills().filter(function (k) { return lessonById[k]; }).length;
    var curMod = ns.lesson ? moduleBySlug[ns.lesson.slug] : null;
    var h = new Date().getHours();
    var greet = h < 11 ? 'Guten Morgen!' : h < 18 ? 'Hallo!' : 'Guten Abend!';
    var path = D.modules.map(function (m) {
      var p = moduleProgress(m), cls = p >= 1 ? 'full' : p > 0 ? 'half' : '';
      var ring = p > 0 && p < 1 ? '<svg class="ring" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="none" stroke="var(--line)" stroke-width="3"/><circle cx="20" cy="20" r="18" fill="none" stroke="var(--blue)" stroke-width="3" stroke-dasharray="' + (113 * p).toFixed(1) + ' 113" transform="rotate(-90 20 20)" stroke-linecap="round"/></svg>' : '';
      return '<a class="station ' + cls + (curMod === m ? ' cur' : '') + '" href="#lernen/' + m.slug + '" aria-label="Modul ' + m.n + ': ' + esc(m.title) + ', ' + Math.round(p * 100) + ' Prozent">' + ring + m.n + '</a>';
    }).join('');
    app.innerHTML = banner() + '<section class="card hero"><div><p class="kicker">' + greet + '</p><h1>Deutsch, Klasse 6</h1>' +
      '<p class="now">' + (curMod ? 'Aktuelles Thema: <b>' + esc(curMod.title) + '</b> – ' + esc(curMod.sub) : 'Alle Themen sind bearbeitet.') + '</p>' +
      '<a class="btn big" href="' + ns.href + '">Heute weiterlernen</a><p class="small muted" style="margin-top:10px">' + esc(ns.label) + ' · ca. 10–15 Minuten</p></div>' +
      '<div><p class="small muted" style="margin-bottom:6px">Dein Lernpfad</p><div class="path">' + path + '</div></div></section>' +
      '<section class="stats" aria-label="Kurzer Überblick"><div class="stat"><b>' + done + ' / ' + lessonOrder.length + '</b><span>Lektionen bearbeitet</span></div>' +
      '<div class="stat"><b>' + due + '</b><span>heute zu wiederholen</span></div>' +
      '<div class="stat"><b>' + done + '</b><span>Regelkarten im Regelheft</span></div></section>';
  }

  function viewLernen(focusSlug) {
    app.innerHTML = banner() + '<h1>Lernen</h1><p class="muted">Zwölf Module mit je zwei Lektionen. <span class="pill">Wiederholung Kl. 5</span> frischt Grundlagen auf, <span class="pill y">Neu in Kl. 6</span> geht weiter. Die Reihenfolge ist ein Vorschlag – deine Schule kann anders vorgehen.</p>' +
      '<div class="grid">' + D.modules.map(function (m) {
        return '<section class="card mod" id="mod-' + m.slug + '"><div class="row"><span class="num">' + String(m.n).padStart(2, '0') + '</span><div><h2 style="margin:0">' + esc(m.title) + '</h2><span class="small muted">' + esc(m.sub) + '</span></div></div>' +
          m.lessons.map(function (l) {
            var s = lessonStatus(l);
            return '<a class="lessonlink" href="#lektion/' + l.id + '"><span>' + esc(l.title) + '<br><span class="pill' + (l.stage === 'neu6' ? ' y' : '') + '">' + (l.stage === 'neu6' ? 'Neu in Kl. 6' : 'Wiederholung Kl. 5') + '</span></span><span class="st">' + (s.done ? '<span class="done">✓ bearbeitet</span><br>bestes Ergebnis ' + Math.round(s.best * 100) + ' %' : 'offen') + '</span></a>';
          }).join('') + '</section>';
      }).join('') + '</div>' +
      '<details class="card"><summary>Fachwörter-Hilfe</summary><table class="mini"><tr><td>Nomen</td><td>Namenwort, Substantiv (der Hund)</td></tr><tr><td>Verb</td><td>Tätigkeitswort (laufen)</td></tr><tr><td>Adjektiv</td><td>Eigenschaftswort (schnell)</td></tr><tr><td>Pronomen</td><td>Fürwort (er, sie)</td></tr><tr><td>Präposition</td><td>Verhältniswort (auf, mit)</td></tr><tr><td>Konjunktion</td><td>Bindewort (und, weil)</td></tr><tr><td>Kasus</td><td>Fall (Nominativ, Genitiv, Dativ, Akkusativ)</td></tr><tr><td>Prädikat</td><td>Satzaussage (das Verb im Satz)</td></tr><tr><td>Präteritum</td><td>einfache Vergangenheit (ging)</td></tr></table></details>';
    if (focusSlug) { var el = document.getElementById('mod-' + focusSlug); if (el) setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 0); }
  }

  function viewLesson(id) {
    var l = lessonById[id]; if (!l) return notFound();
    var m = moduleBySlug[l.slug], st = S.get().settings;
    var open = findOpenAttempt('lesson', id, 'practice');
    var level = st.level || 'training';
    app.innerHTML = '<p><a href="#lernen/' + l.slug + '">← Modul ' + m.n + ': ' + esc(m.title) + '</a></p>' +
      '<section class="card explain"><p class="kicker">Lektion ' + l.n + ' · <span class="pill' + (l.stage === 'neu6' ? ' y' : '') + '">' + (l.stage === 'neu6' ? 'Neu in Kl. 6' : 'Wiederholung Kl. 5') + '</span></p><h1>' + esc(l.title) + '</h1>' +
      '<p><b>Ziel:</b> ' + esc(l.goal) + '</p>' + l.explain + '</section>' +
      '<section class="card"><h2>Beispiel</h2>' + l.example + '<div class="rulecard"><p class="kicker">Regelkarte</p><p style="margin:0">' + esc(l.rule) + '</p></div></section>' +
      '<section class="card" id="run"><h2>Üben: fünf Aufgaben</h2>' +
      (open ? '<p>Du hast diese Übung schon angefangen (' + S.answeredCount(open) + ' von ' + open.tasks.length + ' beantwortet).</p><div class="actions"><button class="btn" data-go="resume">Weitermachen</button><button class="btn ghost" data-go="restart">Neu beginnen</button></div>' :
        '<fieldset style="border:0;padding:0;margin:0"><legend class="small muted" style="margin-bottom:8px">Wähle selbst, wie du üben möchtest:</legend><div class="levels">' +
        lv('basis', 'Basis', 'Übung A, Erklärung bleibt sichtbar') + lv('training', 'Training', 'Übung A') + lv('plus', 'Plus', 'Übung B, andere Beispiele') + '</div></fieldset>' +
        '<div class="actions"><button class="btn big" data-go="start">Los geht’s</button></div>') + '<div id="runner"></div></section>';
    function lv(v, t, d) { return '<label><input type="radio" name="lvl" value="' + v + '"' + (v === level ? ' checked' : '') + '><b>' + t + '</b><span class="small muted">' + d + '</span></label>'; }
    var runHost = $('#runner');
    function start(setId, lvl) {
      var set = l.sets.filter(function (s) { return s.id === setId; })[0];
      $$('#run > .actions, #run fieldset, #run > p').forEach(function (e) { e.remove(); });
      if (lvl === 'basis') runHost.insertAdjacentHTML('beforebegin', '<details open><summary>Erklärung und Beispiel (Basis)</summary>' + l.explain + l.example + '<div class="rulecard" style="margin-bottom:12px"><b>Merke:</b> ' + esc(l.rule) + '</div></details>');
      runner(runHost, { mode: 'practice', unit_id: l.id, tasks: set.tasks, rule: l.rule, title: l.title, back: '#lernen/' + l.slug, backLabel: 'Zum Modul', freshSet: true,
        again: { href: '#lektion/' + l.id, label: setId === 'A' ? 'Übung B (Plus) versuchen' : 'Nochmal üben' } });
      $('#run').scrollIntoView({ block: 'start' });
    }
    app.onclick = function (ev) {
      var b = ev.target.closest('[data-go]'); if (!b) return;
      var go = b.getAttribute('data-go');
      if (go === 'start') {
        var lvl = ($('input[name=lvl]:checked') || {}).value || 'training';
        S.setSetting('level', lvl);
        start(lvl === 'plus' ? 'B' : 'A', lvl);
      } else if (go === 'resume') {
        var setId = taskByQid[open.tasks[0].question_id].set;
        start(setId, 'training');
      } else if (go === 'restart') {
        warnSave(S.discardAttempt(open.attempt_id)); viewLesson(id);
      }
    };
  }

  function viewUeben() {
    var st = S.get();
    app.innerHTML = '<h1>Üben</h1><p class="muted">Lesetexte mit Fragen, Schreibaufgaben mit Plan und Kriterien sowie Übungen zum Sprechen und Zuhören.</p>' +
      '<section class="card"><h2>Lesen</h2><div class="grid">' + D.texts.map(function (t) {
        var ev = eventsFor(t.id, 'reading');
        return '<a class="lessonlink" href="#text/' + t.id + '"><span><b>' + esc(t.title) + '</b><br><span class="small muted">' + esc(t.type) + ' · ' + t.paragraphs.length + ' Absätze</span></span><span class="st">' + (ev.length ? '<span class="done">✓</span> ' + ev[ev.length - 1].first_try_correct_count + '/' + ev[ev.length - 1].planned_task_count : 'offen') + '</span></a>';
      }).join('') + '</div></section>' +
      '<section class="card"><h2>Schreiben</h2><p class="small muted">Freie Texte bewertest du selbst mit Kriterien. Es gibt keine automatische Note.</p><div class="grid">' + D.writing.map(function (w) {
        var d = st.drafts[w.id]; var s = !d || d.status === 'leer' ? 'leer' : d.status === 'selbstgeprueft' ? 'selbst geprüft' : 'geschrieben';
        return '<a class="lessonlink" href="#schreiben/' + w.id + '"><span><b>' + esc(w.title) + '</b><br><span class="small muted">' + esc(w.kind) + '</span></span><span class="st">' + s + '</span></a>';
      }).join('') + '</div></section>' +
      '<section class="card"><h2>Sprechen und Zuhören</h2><p class="small muted">Diese Übungen brauchen eine zweite Person. Die App bewertet keine Aussprache.</p><div class="grid">' +
      D.oral.map(function (o) { var d = st.oral[o.id]; return '<a class="lessonlink" href="#sprechen/' + o.id + '"><span><b>' + esc(o.title) + '</b><br><span class="small muted">' + esc(o.kind) + '</span></span><span class="st">' + (d && d.done ? 'durchgeführt (Selbstauskunft)' : 'offen') + '</span></a>'; }).join('') +
      D.listening.map(function (h) { var ev = eventsFor(h.id, 'listening'); return '<a class="lessonlink" href="#hoeren/' + h.id + '"><span><b>' + esc(h.title) + '</b><br><span class="small muted">Vorlesen durch eine andere Person</span></span><span class="st">' + (ev.length ? '<span class="done">✓</span> ' + ev[ev.length - 1].first_try_correct_count + '/' + ev[ev.length - 1].planned_task_count : 'offen') + '</span></a>'; }).join('') +
      '</div></section>';
  }

  function viewText(id) {
    var t = textById[id]; if (!t) return notFound();
    app.innerHTML = '<p><a href="#ueben">← Üben</a></p><article class="card reading"><p class="kicker">' + esc(t.type) + '</p><h1>' + esc(t.title) + '</h1>' +
      t.paragraphs.map(function (p, i) { return '<p><span class="pn" aria-label="Absatz ' + (i + 1) + '">' + (i + 1) + '</span>' + p + '</p>'; }).join('') +
      (t.note ? '<p class="small muted">' + esc(t.note) + ' Eigener Text für diese App.</p>' : '<p class="small muted">Eigener Text für diese App.</p>') + '</article>' +
      '<section class="card"><h2>Fragen zum Text</h2><p class="small muted">Tipp: Lies zuerst den ganzen Text. Bei Beleg-Fragen suchst du die passende Stelle im Text.</p><div id="runner"></div></section>';
    runner($('#runner'), { mode: 'reading', unit_id: t.id, tasks: t.questions, rule: 'Suche die Stelle im Text, die die Frage beantwortet.', title: t.title, back: '#ueben', backLabel: 'Zu den Übungen' });
  }

  function viewListen(id) {
    var h = listenById[id]; if (!h) return notFound();
    app.innerHTML = '<p><a href="#ueben">← Üben</a></p><section class="card"><p class="kicker">Zuhören · Vorlesen durch eine andere Person</p><h1>' + esc(h.title) + '</h1>' +
      '<ol class="steps"><li>Bitte eine andere Person (z. B. jemand aus deiner Familie), dir den Text vorzulesen. Lies selbst nicht mit.</li><li>Höre aufmerksam zu. Du darfst dir Stichwörter notieren.</li><li>Beantworte danach die Fragen.</li></ol>' +
      '<p class="small muted">Es gibt keine Audiodatei. Die App prüft nur deine Antworten auf die Fragen, nicht dein Hörverstehen insgesamt.</p>' +
      '<details><summary>Für die vorlesende Person (aufklappen)</summary><p class="small muted">Bitte deutlich und in normalem Tempo vorlesen, einmal. Auf Wunsch ein zweites Mal.</p><p>' + esc(h.text) + '</p></details></section>' +
      '<section class="card"><h2>Fragen zum Gehörten</h2><div id="runner"></div></section>';
    runner($('#runner'), { mode: 'listening', unit_id: h.id, tasks: h.questions, rule: 'Denke an deine Notizen zum Gehörten.', title: h.title, back: '#ueben', backLabel: 'Zu den Übungen' });
  }

  function viewWriting(id) {
    var w = writingById[id]; if (!w) return notFound();
    var d = S.get().drafts[id] || { text: '', plan: '', self_check: {}, status: 'leer' };
    function wc(s) { return (s.trim().match(/\S+/g) || []).length; }
    app.innerHTML = '<p><a href="#ueben">← Üben</a></p><section class="card"><p class="kicker">Schreiben · ' + esc(w.kind) + '</p><h1>' + esc(w.title) + '</h1>' +
      '<p style="white-space:pre-line">' + esc(w.task) + '</p>' + (w.picture || '') +
      (w.notes ? '<div class="ex"><b>Notizen:</b><ul>' + w.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul></div>' : '') + '</section>' +
      '<section class="card"><h2>1. Planen</h2><ol>' + w.plan.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ol>' +
      '<div class="field"><label for="plan">Deine Stichwörter (optional)</label><textarea id="plan" style="min-height:110px">' + esc(d.plan || '') + '</textarea></div>' +
      '<details><summary>Formulierungshilfen</summary><ul>' + w.help.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></details></section>' +
      '<section class="card"><h2>2. Schreiben</h2><div class="field"><label for="draft">Dein Text (Entwurf wird automatisch auf diesem Gerät gespeichert)</label><textarea id="draft">' + esc(d.text || '') + '</textarea></div>' +
      '<p class="small muted"><span id="wc"></span> · Richtwert: mindestens ' + w.minWords + ' Wörter – nur eine Orientierung, keine Bewertung. · <span id="saved" aria-live="polite"></span></p>' +
      (d.imported_alt ? '<details><summary>Importierte Fassung (abweichend)</summary><p class="sample">' + esc(d.imported_alt) + '</p></details>' : '') + '</section>' +
      '<section class="card"><h2>3. Selbst prüfen</h2><p class="small muted">Das ist eine <b>Selbsteinschätzung</b>. Die App kann freie Texte nicht zuverlässig bewerten und vergibt keine Note.</p><div class="checks">' +
      w.criteria.map(function (c) { return '<label><input type="checkbox" data-k="' + c.k + '"' + (d.self_check && d.self_check[c.k] ? ' checked' : '') + '><span><b>' + esc(c.label) + ':</b> ' + esc(c.q) + '</span></label>'; }).join('') + '</div>' +
      '<div class="actions"><button class="btn" id="selfdone">Selbstprüfung abschließen</button><span id="status" class="small"></span></div>' +
      '<details><summary>Ein möglicher Beispieltext</summary><p class="small muted">Das ist nur <b>eine</b> mögliche Lösung. Dein Text darf ganz anders sein.</p><p class="sample">' + esc(w.sample) + '</p></details></section>';
    var ta = $('#draft'), pl = $('#plan'), timer;
    function status() {
      var cur = S.get().drafts[id];
      var s = !cur || cur.status === 'leer' ? 'Status: noch leer' : cur.status === 'selbstgeprueft' ? 'Status: geschrieben und selbst geprüft ✓' : 'Status: geschrieben (noch nicht selbst geprüft)';
      $('#status').textContent = s; $('#wc').textContent = wc(ta.value) + ' Wörter';
      $('#selfdone').disabled = !ta.value.trim();
    }
    function persist() {
      var r = S.saveDraft(id, { text: ta.value, plan: pl.value });
      $('#saved').textContent = r.ok ? 'Entwurf gespeichert ' + fmtTime(new Date().toISOString()) + ' Uhr' : 'Nicht gespeichert – Speicher voll oder gesperrt!';
      status();
    }
    [ta, pl].forEach(function (x) { x.addEventListener('input', function () { $('#wc').textContent = wc(ta.value) + ' Wörter'; clearTimeout(timer); timer = setTimeout(persist, 500); }); x.addEventListener('blur', function () { clearTimeout(timer); persist(); }); });
    $$('.checks input').forEach(function (cb) { cb.addEventListener('change', function () { var sc = Object.assign({}, (S.get().drafts[id] || {}).self_check); sc[cb.getAttribute('data-k')] = cb.checked; warnSave(S.saveDraft(id, { text: ta.value, plan: pl.value, self_check: sc })); status(); }); });
    $('#selfdone').addEventListener('click', function () { clearTimeout(timer); var r = S.saveDraft(id, { text: ta.value, plan: pl.value, status: 'selbstgeprueft' }); warnSave(r); if (r.ok) toast('Selbstprüfung gespeichert.'); status(); });
    status();
  }

  function viewOral(id) {
    var o = oralById[id]; if (!o) return notFound();
    var d = S.get().oral[id] || {};
    app.innerHTML = '<p><a href="#ueben">← Üben</a></p><section class="card"><p class="kicker">Sprechen · ' + esc(o.kind) + '</p><h1>' + esc(o.title) + '</h1><p><b>Ziel:</b> ' + esc(o.goal) + '</p>' +
      '<h2>Rollen</h2><ul>' + o.roles.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' +
      '<h2>Ablauf</h2><ol>' + o.steps.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ol>' +
      '<div class="ex"><b>Redemittel:</b><ul>' + o.phrases.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul></div></section>' +
      '<section class="card"><h2>Danach besprechen</h2><p class="small muted">Sprecht gemeinsam über diese Fragen. Die App hört nicht zu und bewertet weder Aussprache noch Gesprächsführung.</p><div class="checks">' +
      o.reflect.map(function (r, i) { return '<label><input type="checkbox" data-i="' + i + '"' + (d.reflect && d.reflect[i] ? ' checked' : '') + '><span>' + esc(r) + '</span></label>'; }).join('') + '</div>' +
      '<div class="field" style="margin-top:12px"><label for="notes">Notizen (optional)</label><textarea id="notes" style="min-height:100px">' + esc(d.notes || '') + '</textarea></div>' +
      '<div class="actions"><button class="btn" id="odone">' + (d.done ? 'Erneut als durchgeführt markieren' : 'Als durchgeführt markieren') + '</button><span class="small muted">Selbstauskunft – keine Bewertung</span></div></section>';
    function save(extra) {
      var refl = {}; $$('.checks input').forEach(function (cb) { refl[cb.getAttribute('data-i')] = cb.checked; });
      var r = S.setOral(id, Object.assign({ reflect: refl, notes: $('#notes').value }, extra || {})); warnSave(r); return r;
    }
    $$('.checks input').forEach(function (cb) { cb.addEventListener('change', function () { save(); }); });
    $('#notes').addEventListener('change', function () { save(); });
    $('#odone').addEventListener('click', function () { var r = save({ done: true }); if (r.ok) toast('Gespeichert: Übung durchgeführt (Selbstauskunft).'); });
  }

  function viewReview() {
    var st = S.get();
    var due = S.dueSkills().filter(function (k) { return lessonById[k]; });
    var later = S.scheduledSkills().filter(function (k) { return lessonById[k] && due.indexOf(k) < 0; });
    var stageLbl = ['erste Wiederholung', 'nach 1 Tag', 'nach 3 Tagen', 'nach 7 Tagen'];
    app.innerHTML = '<h1>Wiederholen</h1><p class="muted">Hier landen Lernziele, bei denen eine Aufgabe beim ersten Versuch nicht geklappt hat. Nach einer gelungenen Wiederholung (mind. 4 von 5) kommt die nächste nach 1, 3 und 7 Tagen – mit anderen Aufgaben.</p>' +
      '<section class="card"><h2>Heute dran</h2>' + (due.length ? due.map(function (k) {
        var l = lessonById[k], s = st.skills[k];
        return '<div class="lessonlink" style="margin-bottom:8px"><span><b>' + esc(l.title) + '</b><br><span class="small muted">' + esc(moduleBySlug[l.slug].title) + ' · ' + stageLbl[Math.min(s.stage, 3)] + ' · ' + s.errors + ' Fehler gesammelt</span></span><button class="btn" data-rev="' + esc(k) + '">Wiederholen</button></div>';
      }).join('') : '<p>Heute ist nichts fällig. ' + (later.length ? 'Die nächsten Wiederholungen siehst du unten.' : 'Arbeite an neuen Lektionen weiter.') + '</p>') + '</section>' +
      (later.length ? '<section class="card"><h2>Später</h2><ul class="hist">' + later.map(function (k) { return '<li><span>' + esc(lessonById[k].title) + '</span><span class="muted">ab ' + fmtDate(st.skills[k].due) + '</span></li>'; }).join('') + '</ul><p class="small muted">Die Termine richten sich nach der Uhr dieses Geräts.</p></section>' : '') +
      '<div id="runner"></div>';
    app.onclick = function (ev) {
      var b = ev.target.closest('[data-rev]'); if (!b) return;
      var k = b.getAttribute('data-rev'), l = lessonById[k];
      // Andere Formulierung: das Set, das zuletzt NICHT geübt wurde.
      var ev2 = eventsFor(k).filter(function (e) { return e.mode === 'practice' || e.mode === 'review'; });
      var last = ev2.length ? taskByQid[ev2[ev2.length - 1].evidence[0].question_id] : null;
      var setId = last && last.set === 'A' ? 'B' : 'A';
      var set = l.sets.filter(function (s) { return s.id === setId; })[0];
      app.onclick = null;
      app.innerHTML = '<p><a href="#wiederholen">← Wiederholen</a></p><section class="card"><p class="kicker">Wiederholung</p><h1>' + esc(l.title) + '</h1><div class="rulecard"><b>Merke:</b> ' + esc(l.rule) + '</div></section><div id="runner"></div>';
      runner($('#runner'), { mode: 'review', unit_id: k, tasks: set.tasks, rule: l.rule, title: l.title, back: '#wiederholen', backLabel: 'Zurück zu Wiederholen', freshSet: true });
    };
  }

  /* ---------- Klassenarbeit / Abschlusscheck ---------- */
  function viewExams() {
    function row(e) {
      var done = eventsFor(e.id), open = findOpenAttempt(e.kind, e.id, 'exam');
      var last = done[done.length - 1];
      return '<a class="lessonlink" href="#pruefung/' + e.id + '"><span><b>' + esc(e.title) + '</b><br><span class="small muted">' + esc(e.sub || e.tested) + ' · ' + e.tasks.length + ' Aufgaben</span></span><span class="st">' +
        (open ? 'angefangen' : last ? '<span class="done">✓</span> ' + last.first_try_correct_count + '/' + last.planned_task_count : 'offen') + '</span></a>';
    }
    app.innerHTML = '<h1>Klassenarbeit</h1><p class="muted">Hier testest du dich unter Prüfungsbedingungen: keine Hinweise, Lösungen erst nach der Abgabe. Das ist ein Übungstest der App, keine Schulnote.</p>' +
      '<section class="card"><h2>Probe-Klassenarbeiten</h2><div class="grid">' + D.exams.map(row).join('') + '</div></section>' +
      '<section class="card"><h2>Abschlusschecks</h2><p class="small muted">Je zehn neue Aufgaben pro Bereich. Ein gutes Ergebnis zeigt, dass du diese Aufgaben lösen kannst – nicht automatisch alle Lese-, Schreib- und Sprechfähigkeiten des Bereichs.</p><div class="grid">' + D.mastery.map(row).join('') + '</div></section>';
  }

  function viewExam(id) {
    var e = examById[id]; if (!e) return notFound();
    var open = findOpenAttempt(e.kind, e.id, 'exam');
    var done = eventsFor(e.id);
    var head = '<p><a href="#klassenarbeit">← Klassenarbeit</a></p><section class="card"><p class="kicker">' + (e.kind === 'exam' ? 'Probe-Klassenarbeit' : 'Abschlusscheck · ' + esc(e.area)) + '</p><h1>' + esc(e.title) + '</h1>' +
      (e.tested ? '<p><b>Geprüft wird:</b> ' + esc(e.tested) + '</p>' : '<p>' + esc(e.sub) + '</p>');
    if (e.kind === 'mastery_check' && window.DEUTSCH_FAMILY_MAP) {
      var familyTopic = 'deutsch-svetlana.topic.' + e.id.split('.').pop();
      var required = window.DEUTSCH_FAMILY_MAP.topics[familyTopic] || [];
      head += '<p class="small muted">Für die Familien-Themenbelohnung: zuerst die zugehörigen ' + required.length + ' Lektionen abschließen und synchronisieren; danach diesen Check ohne Hinweise mit mindestens 8 von 10 richtigen Antworten abgeben. Wiederholungen bringen keine doppelte Belohnung.</p>';
    }
    if (!open) {
      app.innerHTML = head + '<ul><li>' + e.tasks.length + ' Aufgaben, keine Hinweise.</li><li>Lösungen siehst du erst nach der Abgabe.</li><li>Abgeben kannst du, wenn alle Aufgaben beantwortet sind.</li><li>Unterbrichst du, bleibt der Versuch offen und gilt nicht als abgeschlossen.</li></ul>' +
        '<div class="actions"><button class="btn big" id="ex-start">' + (done.length ? 'Neuen Versuch starten' : 'Starten') + '</button></div></section>' +
        (done.length ? '<section class="card"><h2>Bisherige Versuche</h2><ul class="hist">' + done.slice().reverse().map(function (r) { return '<li><span>' + fmtDate(r.completed_at) + ', ' + fmtTime(r.completed_at) + ' Uhr</span><span><b>' + r.first_try_correct_count + ' / ' + r.planned_task_count + '</b> richtig <button class="linkbtn" data-review="' + esc(r.event_id) + '">Auswertung ansehen</button></span></li>'; }).join('') + '</ul></section>' : '');
      $('#ex-start').addEventListener('click', function () {
        this.disabled = true;
        var r = S.startAttempt({ kind: e.kind, mode: 'exam', unit_id: e.id, material_version: D.MATERIAL_VERSION, tasks: e.tasks.map(function (t) { return { question_id: t.qid, variant_id: t.variant }; }) });
        warnSave(r); viewExam(id);
      });
      app.onclick = function (ev) { var b = ev.target.closest('[data-review]'); if (!b) return; var rec = done.filter(function (x) { return x.event_id === b.getAttribute('data-review'); })[0]; if (rec) examReview(e, rec, head); };
      return;
    }
    // Bearbeitung
    app.onclick = null;
    var att = open;
    var comps = {};
    app.innerHTML = head + '<p class="small muted">Begonnen am ' + fmtDate(att.started_at) + ', ' + fmtTime(att.started_at) + ' Uhr. Deine Antworten werden laufend gespeichert.</p></section>' +
      '<form class="card" id="exf" novalidate>' + att.tasks.map(function (ref, i) { var t = taskByQid[ref.question_id]; return '<div class="examtask" data-q="' + t.qid + '"><div class="prompt"><span class="no">' + (i + 1) + '.</span>' + t.prompt + '</div><div class="mount"></div></div>'; }).join('') +
      '<div class="sticky-submit"><div class="row"><span id="cnt" aria-live="polite"></span><button type="button" class="btn" id="ex-submit">Abgeben</button><button type="button" class="linkbtn" id="ex-discard">Versuch verwerfen</button></div><div id="confirm"></div></div></form>';
    att.tasks.forEach(function (ref) {
      var t = taskByQid[ref.question_id], el = $('[data-q="' + t.qid + '"] .mount'), timer;
      var a = att.answers[t.qid];
      comps[t.qid] = Comp.render(t, el, { seed: att.seed + t.qid, value: a ? a.first : undefined, onChange: function (v) {
        clearTimeout(timer);
        timer = setTimeout(function () {
          var g = C.grade(t, v);
          var r = g === null ? S.clearAnswer(att.attempt_id, t.qid) : S.recordAnswer(att.attempt_id, t.qid, v, g, { exam: true });
          warnSave(r); count();
        }, t.type === 'input' ? 350 : 0);
      } });
    });
    function count() { var n = S.answeredCount(S.getAttempt(att.attempt_id) || att); $('#cnt').textContent = n + ' von ' + att.tasks.length + ' beantwortet'; $('#ex-submit').disabled = n < att.tasks.length; }
    count();
    $('#exf').addEventListener('submit', function (ev) { ev.preventDefault(); });
    $('#ex-submit').addEventListener('click', function () {
      $('#confirm').innerHTML = '<div class="fb info"><p><b>Wirklich abgeben?</b> Danach kannst du nichts mehr ändern.</p><div class="actions"><button type="button" class="btn" id="ex-yes">Ja, abgeben</button><button type="button" class="btn ghost" id="ex-no">Weiterarbeiten</button></div></div>';
      $('#ex-no').onclick = function () { $('#confirm').innerHTML = ''; };
      $('#ex-yes').onclick = function () {
        this.disabled = true;
        // Eingaben, die noch im Verzögerungs-Timer stecken, jetzt sichern
        att.tasks.forEach(function (ref) { var t = taskByQid[ref.question_id], v = comps[t.qid].get(), g = C.grade(t, v); if (g !== null) S.recordAnswer(att.attempt_id, t.qid, v, g, { exam: true }); });
        var res = S.completeAttempt(att.attempt_id, describe, skillOf);
        if (!res.ok) { this.disabled = false; $('#confirm').insertAdjacentHTML('beforeend', '<p class="msg">' + (res.error === 'incomplete' ? 'Es fehlen noch Antworten.' : 'Speichern fehlgeschlagen. Die Arbeit ist noch nicht abgegeben.') + '</p>'); count(); return; }
        refreshNav();
        examReview(e, res.record, head);
      };
    });
    $('#ex-discard').addEventListener('click', function () {
      $('#confirm').innerHTML = '<div class="fb no"><p>Diesen Versuch verwerfen? Deine bisherigen Antworten werden gelöscht und nicht gewertet.</p><div class="actions"><button type="button" class="btn warn" id="d-yes">Verwerfen</button><button type="button" class="btn ghost" id="d-no">Abbrechen</button></div></div>';
      $('#d-no').onclick = function () { $('#confirm').innerHTML = ''; };
      $('#d-yes').onclick = function () { warnSave(S.discardAttempt(att.attempt_id)); viewExam(id); };
    });
  }

  function examReview(e, rec, head) {
    app.onclick = null;
    app.innerHTML = head + '<div class="stats" style="margin-top:12px"><div class="stat"><b>' + rec.first_try_correct_count + ' / ' + rec.planned_task_count + '</b><span>richtig</span></div><div class="stat"><b>' + Math.round(100 * rec.first_try_correct_count / rec.planned_task_count) + ' %</b><span>Anteil</span></div><div class="stat"><b>' + fmtDate(rec.completed_at) + '</b><span>abgegeben ✓ gespeichert</span></div></div>' +
      (e.kind === 'mastery_check' ? '<p class="small muted" style="margin-top:10px">Dieser Check prüft nur die genannten Aufgaben. Schreiben, Sprechen und ausführliches Lesen werden hier nicht automatisch bewertet.</p>' : '<p class="small muted" style="margin-top:10px">Das ist ein Übungstest der App – keine Schulnote.</p>') + '</section>' +
      '<section class="card locked"><h2>Auswertung</h2>' + rec.evidence.map(function (ev, i) {
        var t = taskByQid[ev.question_id];
        if (!t) return '<div class="examtask">Aufgabe nicht mehr vorhanden.</div>';
        return '<div class="examtask" data-q="' + t.qid + '"><div class="prompt"><span class="no">' + (i + 1) + '.</span>' + t.prompt + '</div><div class="mount"></div>' +
          '<div class="result ' + (ev.first_try_correct ? 'ok' : 'no') + '">' + (ev.first_try_correct ? IC.ok + 'Richtig' : IC.no + 'Nicht richtig') + '</div>' +
          (ev.first_try_correct ? '' : '<p><b>Lösung:</b> ' + esc(stripTags(C.solutionText(t))) + '</p>') + '<p class="small">' + t.explain + '</p></div>';
      }).join('') + '<div class="actions"><a class="btn" href="#klassenarbeit">Zur Übersicht</a>' + (rec.evidence.some(function (x) { return !x.first_try_correct; }) ? '<a class="btn ghost" href="#wiederholen">Fehler wiederholen</a>' : '') + '</div></section>';
    rec.evidence.forEach(function (ev) {
      var t = taskByQid[ev.question_id]; if (!t) return;
      var v = restoreValue(t, ev.answer);
      var c = Comp.render(t, $('[data-q="' + t.qid + '"] .mount'), { seed: 'review' + rec.attempt_id + t.qid, value: v });
      c.lock(true); if (t.type === 'mc') c.showSolution();
    });
    window.scrollTo(0, 0);
  }
  function restoreValue(t, a) {
    if (!a) return undefined;
    if (t.type === 'mc') return a.option_index;
    if (t.type === 'input') return a.text;
    if (t.type === 'order') return a.sequence;
    if (t.type === 'match') return a.mapping;
    if (t.type === 'mark') return a.tokens;
  }

  /* ---------- Fortschritt + Einstellungen ---------- */
  function viewProgress() {
    var st = S.get(), ev = st.events;
    var practice = ev.filter(function (e) { return e.kind === 'lesson'; });
    var tot = practice.reduce(function (a, e) { return a + e.planned_task_count; }, 0), ok = practice.reduce(function (a, e) { return a + e.first_try_correct_count; }, 0);
    var done = lessonOrder.filter(function (l) { return lessonStatus(l).done; });
    var drafts = D.writing.map(function (w) { return st.drafts[w.id]; });
    app.innerHTML = banner() + '<h1>Fortschritt</h1>' +
      '<section class="stats"><div class="stat"><b>' + done.length + ' / ' + lessonOrder.length + '</b><span>Lektionen bearbeitet</span></div><div class="stat"><b>' + (tot ? Math.round(100 * ok / tot) + ' %' : '–') + '</b><span>beim ersten Versuch richtig (Übungen)</span></div>' +
      '<div class="stat"><b>' + drafts.filter(function (d) { return d && d.status === 'selbstgeprueft'; }).length + ' / ' + D.writing.length + '</b><span>Texte selbst geprüft</span></div></section>' +
      '<section class="card" style="margin-top:18px"><h2>Module</h2>' + D.modules.map(function (m) {
        var p = moduleProgress(m), evs = practice.filter(function (e) { return lessonById[e.unit_id] && lessonById[e.unit_id].slug === m.slug; });
        var t2 = evs.reduce(function (a, e) { return a + e.planned_task_count; }, 0), o2 = evs.reduce(function (a, e) { return a + e.first_try_correct_count; }, 0);
        return '<div class="prow"><span>' + m.n + '. ' + esc(m.title) + '</span><div class="bar" role="img" aria-label="' + Math.round(p * 100) + ' Prozent bearbeitet"><i style="width:' + Math.round(p * 100) + '%"></i></div><span class="num small">' + (t2 ? Math.round(100 * o2 / t2) + ' % richtig' : '–') + '</span></div>';
      }).join('') + '<p class="small muted">Balken: bearbeitete Lektionen. Prozent: Anteil der Aufgaben, die beim ersten Versuch richtig waren.</p></section>' +
      '<section class="card"><h2>Mein Regelheft</h2>' + (done.length ? '<div class="rules">' + done.map(function (l) { return '<div class="rulecard"><p class="kicker">' + esc(moduleBySlug[l.slug].title) + '</p><b>' + esc(l.title) + '</b><p class="small" style="margin:.3em 0 0">' + esc(l.rule) + '</p></div>'; }).join('') + '</div>' : '<p class="muted">Nach jeder bearbeiteten Lektion kommt hier eine Regelkarte dazu.</p>') + '</section>' +
      '<section class="card"><h2>Verlauf</h2>' + (ev.length ? '<ul class="hist">' + ev.slice(-25).reverse().map(function (e) {
        var kind = e.kind === 'exam' ? 'Klassenarbeit' : e.kind === 'mastery_check' ? 'Abschlusscheck' : e.mode === 'review' ? 'Wiederholung' : e.mode === 'reading' ? 'Lesen' : e.mode === 'listening' ? 'Zuhören' : 'Lektion';
        return '<li><span>' + fmtDate(e.completed_at) + ' · ' + kind + ': ' + esc(unitTitle(e.unit_id)) + '</span><span><b>' + Number(e.first_try_correct_count) + ' / ' + Number(e.planned_task_count) + '</b></span></li>';
      }).join('') + '</ul>' : '<p class="muted">Noch keine Ergebnisse.</p>') + '</section>' +
      '<details class="card" id="settings"><summary>Einstellungen</summary>' +
      '<h3>Darstellung</h3><label class="row"><input type="checkbox" id="big"' + (st.settings.big ? ' checked' : '') + '> Größere Schrift</label>' +
      '<h3 style="margin-top:16px">Sicherung</h3><p class="small">Die Sicherung enthält deine Ergebnisse, Wiederholungen und <b>auch deine eigenen Texte und Notizen</b>. Sie bleibt auf deinem Gerät, bis du sie selbst weitergibst.</p>' +
      '<div class="actions"><button class="btn soft" id="exp">Sicherung herunterladen</button><label class="btn ghost" for="imp">Sicherung laden …</label><input type="file" id="imp" accept="application/json,.json" class="sr"></div><div id="impmsg" aria-live="polite"></div>' +
      '<h3 style="margin-top:16px">Alles zurücksetzen</h3><p class="small">Löscht alle Ergebnisse, Entwürfe und Einstellungen auf diesem Gerät. Lade vorher eine Sicherung herunter.</p><div class="actions"><button class="btn ghost" id="reset">Zurücksetzen …</button></div><div id="resetbox"></div>' +
      '<h3 style="margin-top:16px">Über diese App</h3><p class="small">Grundlage: Kernlehrplan Deutsch 2022 für Gesamtschule/Sekundarschule NRW, Kompetenzerwartungen bis Ende Klasse 6. Alle Texte und Aufgaben sind eigene Formulierungen. Das an deiner Schule verwendete Lehrbuch ist der App nicht bekannt; die Reihenfolge der Module ist ein Vorschlag. Offizielle Quelle (öffnet extern, nicht nötig für die App): <a href="https://lehrplannavigator.nrw.de/sekundarstufe-i/gesamtschule/deutsch-neu-ab-20222023-gesamtschule" target="_blank" rel="noopener noreferrer">Lehrplannavigator NRW</a></p></details>';
    $('#big').addEventListener('change', function () { warnSave(S.setSetting('big', this.checked)); document.documentElement.classList.toggle('big', this.checked); });
    $('#exp').addEventListener('click', function () {
      var blob = new Blob([S.exportData()], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      var d = new Date(); a.download = 'deutschtraining-klasse6-sicherung-' + d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') + '.json';
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      toast('Sicherung erstellt.');
    });
    $('#imp').addEventListener('change', function () {
      var f = this.files && this.files[0], box = $('#impmsg'); this.value = '';
      if (!f) return;
      if (f.size > 5 * 1024 * 1024) { box.innerHTML = '<p class="msg">Die Datei ist zu groß (max. 5 MB).</p>'; return; }
      var rd = new FileReader();
      rd.onload = function () {
        var r = S.importData(String(rd.result));
        if (!r.ok) { box.innerHTML = '<p class="msg">' + esc(r.error) + '</p>'; return; }
        var p = r.report;
        box.innerHTML = '<div class="fb ok"><p><b>Import abgeschlossen.</b> Vorher wurde eine Sicherheitskopie im Browser abgelegt.</p><ul class="small"><li>' + p.added + ' neue Ergebnisse übernommen</li><li>' + p.same + ' Ergebnisse waren schon vorhanden</li>' +
          (p.conflicts ? '<li>' + p.conflicts + ' abweichende Ergebnisse mit gleicher ID – vorhandene Fassung behalten</li>' : '') + '<li>' + p.drafts_added + ' Entwürfe übernommen' + (p.drafts_conflicts ? ', ' + p.drafts_conflicts + ' abweichende Entwürfe als „Importierte Fassung“ abgelegt' : '') + '</li></ul></div>';
        refreshNav();
      };
      rd.onerror = function () { box.innerHTML = '<p class="msg">Die Datei konnte nicht gelesen werden.</p>'; };
      rd.readAsText(f);
    });
    $('#reset').addEventListener('click', function () {
      $('#resetbox').innerHTML = '<div class="fb no"><p><b>Wirklich alles löschen?</b> Hast du eine Sicherung heruntergeladen? Tippe zur Bestätigung <b>LÖSCHEN</b> ein.</p><div class="field"><label for="rconf">Bestätigung</label><input type="text" id="rconf" autocomplete="off"></div><div class="actions"><button class="btn warn" id="r-yes" disabled>Endgültig zurücksetzen</button><button class="btn ghost" id="r-no">Abbrechen</button></div></div>';
      $('#rconf').addEventListener('input', function () { $('#r-yes').disabled = this.value.trim() !== 'LÖSCHEN'; });
      $('#r-no').onclick = function () { $('#resetbox').innerHTML = ''; };
      $('#r-yes').onclick = function () { var r = S.resetAll(); warnSave(r); if (r.ok) { toast('Alles zurückgesetzt.'); document.documentElement.classList.remove('big'); refreshNav(); viewProgress(); } };
    });
    if (location.hash === '#einstellungen') $('#settings').open = true;
  }

  function notFound() { app.innerHTML = '<section class="card"><h1>Nicht gefunden</h1><p>Diese Seite gibt es nicht.</p><a class="btn" href="#start">Zum Start</a></section>'; }

  /* ---------- Router ---------- */
  function refreshNav() {
    var due = S.dueSkills().filter(function (k) { return lessonById[k]; }).length;
    var cur = (location.hash.slice(1).split('/')[0]) || 'start';
    var map = { lektion: 'lernen', text: 'ueben', schreiben: 'ueben', sprechen: 'ueben', hoeren: 'ueben', pruefung: 'klassenarbeit', einstellungen: 'fortschritt' };
    cur = map[cur] || cur;
    nav.innerHTML = NAV.map(function (n) {
      return '<a href="#' + n[0] + '"' + (n[0] === cur ? ' aria-current="page"' : '') + '><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + n[2] + '</svg><span class="lbl">' + n[1] + '</span>' + (n[0] === 'wiederholen' && due ? '<span class="badge" aria-label="' + due + ' fällig">' + due + '</span>' : '') + '</a>';
    }).join('');
  }
  function route() {
    var h = decodeURIComponent(location.hash.slice(1)) || 'start';
    var parts = h.split('/'), v = parts[0], arg = parts.slice(1).join('/');
    app.onclick = null;
    refreshNav();
    switch (v) {
      case 'start': viewStart(); break;
      case 'lernen': viewLernen(arg); break;
      case 'lektion': viewLesson(arg); break;
      case 'ueben': viewUeben(); break;
      case 'text': viewText(arg); break;
      case 'schreiben': viewWriting(arg); break;
      case 'sprechen': viewOral(arg); break;
      case 'hoeren': viewListen(arg); break;
      case 'wiederholen': viewReview(); break;
      case 'klassenarbeit': viewExams(); break;
      case 'pruefung': viewExam(arg); break;
      case 'fortschritt': case 'einstellungen': viewProgress(); break;
      default: notFound();
    }
    if (v !== 'lernen' || !arg) window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', route);
  if (S.get().settings.big) document.documentElement.classList.add('big');
  route();

  /* ---------- Lokale Schnittstelle (für eine spätere Anbindung) ---------- */
  window.DeutschKlasse6 = Object.freeze({
    namespace: D.NS, schemaVersion: window.DK6Store.SCHEMA_VERSION, materialVersion: D.MATERIAL_VERSION,
    storageKeys: Object.freeze(Object.assign({}, window.DK6Store.KEYS)),
    slotId: 'dk6-integration-slot',
    // Abo: fn(record) wird nach erfolgreichem Speichern genau einmal je neuem Ergebnis aufgerufen. Alte Ergebnisse werden nicht nachgeliefert.
    onResult: function (fn) { return S.onComplete(fn); },
    // Kopie aller abgeschlossenen Ergebnisse (nur lesen).
    getResults: function () { return JSON.parse(JSON.stringify(S.get().events)); }
  });

  /* ---------- PWA: nur auf http(s), nie auf file:// ---------- */
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () { /* offline-Funktion optional */ }); });
  }
})();
