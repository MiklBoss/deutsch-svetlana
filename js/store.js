/* Deutschtraining · Klasse 6 — lokaler Speicher, Ergebnisse, Wiederholung, Export/Import.
 * Kein Netzwerk. Speicher wird injiziert (localStorage im Browser, Attrappe in Tests).
 * Stabile Schlüssel: siehe KEYS. Schema-Version: SCHEMA_VERSION.
 */
(function (root) {
  'use strict';

  var SCHEMA_VERSION = 1;
  var NS = 'deutsch-klasse6';
  var KEYS = {
    state: NS + '.state.v1',
    backup: NS + '.backup.v1',
    corrupt: NS + '.corrupt.v1'
  };
  var EXPORT_FORMAT = NS + '-export';
  var EXPORT_FORMAT_VERSION = 1;
  var MAX_IMPORT_CHARS = 5 * 1024 * 1024;
  var REVIEW_DAYS = [1, 3, 7];
  var DAY = 86400000;

  function emptyState() {
    return { schema_version: SCHEMA_VERSION, events: [], open_attempts: {}, skills: {}, drafts: {}, oral: {}, settings: { level: 'training' }, last_unit: null };
  }

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function deepFreeze(o) {
    if (o && typeof o === 'object' && !Object.isFrozen(o)) {
      Object.freeze(o);
      Object.keys(o).forEach(function (k) { deepFreeze(o[k]); });
    }
    return o;
  }

  function create(storage, opts) {
    opts = opts || {};
    var now = opts.now || function () { return Date.now(); };
    var rand = opts.random || function () { return Math.random(); };
    var listeners = [];
    var state = null;
    var loadProblem = null;

    function iso(t) { return new Date(t == null ? now() : t).toISOString(); }
    function newId(prefix) {
      var s = '';
      for (var i = 0; i < 4; i++) s += Math.floor(rand() * 0x10000).toString(16).padStart(4, '0');
      return prefix + '-' + now().toString(36) + '-' + s;
    }

    function load() {
      loadProblem = null;
      var raw = null;
      try { raw = storage.getItem(KEYS.state); } catch (e) { loadProblem = 'unavailable'; }
      if (raw) {
        try {
          var parsed = JSON.parse(raw);
          if (!parsed || parsed.schema_version !== SCHEMA_VERSION) throw new Error('schema');
          state = Object.assign(emptyState(), parsed);
        } catch (e) {
          // Nichts löschen: unlesbaren Stand getrennt aufbewahren.
          try { storage.setItem(KEYS.corrupt, raw); } catch (e2) { /* ignore */ }
          loadProblem = 'corrupt';
          state = emptyState();
        }
      } else {
        state = emptyState();
      }
      return state;
    }

    // Liefert {ok:true} erst nach erfolgreichem setItem.
    function save() {
      try {
        storage.setItem(KEYS.state, JSON.stringify(state));
        return { ok: true };
      } catch (e) {
        return { ok: false, error: (e && e.name === 'QuotaExceededError') ? 'quota' : 'blocked' };
      }
    }

    function get() { return state; }

    /* ---------- Versuche ---------- */
    // tasks: [{question_id, variant_id}]
    function startAttempt(p) {
      var a = {
        attempt_id: newId('att'), event_id: newId('evt'),
        kind: p.kind, mode: p.mode || 'practice', unit_id: p.unit_id,
        material_version: p.material_version || '1.0.0',
        started_at: iso(), tasks: p.tasks.map(function (t) { return { question_id: t.question_id, variant_id: t.variant_id || 'v1' }; }),
        answers: {}, hints: {}, seed: newId('seed'), submitted: false,
        family_context: root.FamilyLearning && root.DeutschFamily ? root.FamilyLearning.beginUnit(root.DeutschFamily.unit(p.unit_id)) : null
      };
      state.open_attempts[a.attempt_id] = a;
      if (p.kind === 'lesson' && a.mode === 'practice') state.last_unit = p.unit_id;
      var r = save();
      return { attempt: a, saved: r.ok, error: r.error };
    }

    function getAttempt(id) { return state.open_attempts[id] || null; }

    function findOpen(kind, unit_id, mode) {
      var ids = Object.keys(state.open_attempts);
      for (var i = 0; i < ids.length; i++) {
        var a = state.open_attempts[ids[i]];
        if (a.kind === kind && a.unit_id === unit_id && !a.submitted && (!mode || a.mode === mode)) return a;
      }
      return null;
    }

    // Nur im Prüfungsmodus: Antwort wieder leeren (z. B. Reihenfolge zurückgesetzt).
    function clearAnswer(attempt_id, qid) {
      var a = getAttempt(attempt_id); if (!a || a.submitted) return { ok: false };
      delete a.answers[qid];
      return save();
    }

    function discardAttempt(id) { delete state.open_attempts[id]; return save(); }

    function markHint(attempt_id, qid) {
      var a = getAttempt(attempt_id); if (!a) return { ok: false };
      if (a.answers[qid] && a.answers[qid].first != null) {
        // Hinweis nach erster Antwort: als Hilfe zur Korrektur zählen.
        a.answers[qid].hint_after_first = true;
      } else {
        a.hints[qid] = true;
      }
      return save();
    }

    // Erste Antwort wird festgeschrieben; spätere Antworten ändern nur den Status.
    // status: first_correct | first_wrong | corrected | solution_shown
    function recordAnswer(attempt_id, qid, value, correct, opts) {
      opts = opts || {};
      var a = getAttempt(attempt_id); if (!a) return { ok: false, error: 'no_attempt' };
      if (a.submitted) return { ok: false, error: 'locked' };
      var e = a.answers[qid];
      if (!e) {
        e = a.answers[qid] = { first: value, first_correct: !!correct, hint_before_first: !!a.hints[qid], status: correct ? 'first_correct' : 'first_wrong', last: value };
      } else if (opts.exam) {
        // Prüfungsmodus: Antwort darf bis zur Abgabe geändert werden, keine Rückmeldung.
        e.first = value; e.first_correct = !!correct; e.last = value;
      } else if (opts.solutionShown) {
        if (e.status === 'first_wrong') e.status = 'solution_shown';
      } else {
        e.last = value;
        if (e.status === 'first_wrong' && correct) e.status = 'corrected';
      }
      return save();
    }

    function answeredCount(a) {
      return a.tasks.filter(function (t) { return a.answers[t.question_id] && a.answers[t.question_id].first != null; }).length;
    }

    function findEventByAttempt(attempt_id) {
      for (var i = 0; i < state.events.length; i++) if (state.events[i].attempt_id === attempt_id) return state.events[i];
      return null;
    }

    function buildRecord(a, describe) {
      var ev = a.tasks.map(function (t) {
        var e = a.answers[t.question_id];
        return {
          question_id: t.question_id, variant_id: t.variant_id,
          answer: describe ? describe(t.question_id, e.first) : e.first,
          first_try_correct: !!e.first_correct,
          hint_used: !!(e.hint_before_first || e.hint_after_first || a.hints[t.question_id]),
          final_status: e.status
        };
      });
      return {
        schema_version: SCHEMA_VERSION,
        event_id: a.event_id, attempt_id: a.attempt_id, unit_id: a.unit_id,
        material_version: a.material_version, kind: a.kind, mode: a.mode,
        started_at: a.started_at, completed_at: iso(),
        planned_task_count: a.tasks.length, answer_count: answeredCount(a),
        first_try_correct_count: ev.filter(function (x) { return x.first_try_correct; }).length,
        hints_count: ev.filter(function (x) { return x.hint_used; }).length,
        completed: true, active_time_seconds: null, evidence: ev,
        family_context: a.family_context || null
      };
    }

    // Abschluss: nur wenn alle Aufgaben beantwortet. Idempotent je attempt_id.
    function completeAttempt(attempt_id, describe, skillOf) {
      var existing = findEventByAttempt(attempt_id);
      if (existing) return { ok: true, duplicate: true, record: existing };
      var a = getAttempt(attempt_id);
      if (!a) return { ok: false, error: 'no_attempt' };
      if (answeredCount(a) < a.tasks.length) return { ok: false, error: 'incomplete', missing: a.tasks.length - answeredCount(a) };
      var rec = buildRecord(a, describe);
      var snapshot = clone(state);
      a.submitted = true;
      state.events.push(rec);
      delete state.open_attempts[attempt_id];
      updateSkills(rec, skillOf);
      var r = save();
      if (!r.ok) { state = snapshot; return { ok: false, error: r.error }; }
      emit(rec);
      return { ok: true, duplicate: false, record: rec };
    }

    /* ---------- Wiederholung ---------- */
    function skillEntry(id) {
      if (!state.skills[id]) state.skills[id] = { errors: 0, stage: 0, due: null, done: false, reviews: 0 };
      return state.skills[id];
    }

    function updateSkills(rec, skillOf) {
      var t = now();
      if (rec.mode === 'review') {
        var s = skillEntry(rec.unit_id);
        s.reviews++;
        var ok = rec.first_try_correct_count >= rec.planned_task_count - 1;
        if (ok) {
          if (s.stage >= REVIEW_DAYS.length) { s.done = true; s.due = null; }
          else { s.due = iso(t + REVIEW_DAYS[s.stage] * DAY); s.stage++; }
        }
        // Falsche Wiederholung schiebt den Plan nicht weiter.
        return;
      }
      rec.evidence.forEach(function (e) {
        if (e.first_try_correct) return;
        var skill = skillOf ? skillOf(e.question_id) : null;
        if (!skill) return;
        var s = skillEntry(skill);
        s.errors++; s.stage = 0; s.done = false; s.due = iso(t);
      });
    }

    function dueSkills() {
      var t = now();
      return Object.keys(state.skills).filter(function (k) {
        var s = state.skills[k];
        return !s.done && s.due && Date.parse(s.due) <= t;
      });
    }

    function scheduledSkills() {
      return Object.keys(state.skills).filter(function (k) { var s = state.skills[k]; return !s.done && s.due; });
    }

    /* ---------- Entwürfe / Mündlich / Einstellungen ---------- */
    function saveDraft(id, patch) {
      var d = state.drafts[id] || { text: '', plan: '', self_check: {}, status: 'leer', updated_at: null };
      Object.assign(d, patch, { updated_at: iso() });
      if (d.status === 'leer' && d.text.trim()) d.status = 'geschrieben';
      state.drafts[id] = d;
      return save();
    }
    function setOral(id, patch) { state.oral[id] = Object.assign(state.oral[id] || {}, patch, { updated_at: iso() }); return save(); }
    function setSetting(k, v) { state.settings[k] = v; return save(); }

    /* ---------- Abo auf Abschlüsse ---------- */
    function onComplete(fn) {
      listeners.push(fn);
      return function () { listeners = listeners.filter(function (f) { return f !== fn; }); };
    }
    function emit(rec) {
      var copy = deepFreeze(clone(rec));
      listeners.slice().forEach(function (fn) { try { fn(copy); } catch (e) { /* Listener-Fehler isolieren */ } });
      if (opts.dispatch) opts.dispatch(copy);
    }

    /* ---------- Export / Import ---------- */
    function exportData() {
      return JSON.stringify({ format: EXPORT_FORMAT, format_version: EXPORT_FORMAT_VERSION, exported_at: iso(), data: clone(state) }, null, 2);
    }

    var ID_RE = /^[A-Za-z0-9._:-]{1,120}$/;
    function isStr(v, max) { return typeof v === 'string' && v.length <= (max || 200); }
    function validEvent(e) {
      return e && typeof e === 'object' && ID_RE.test(e.event_id) && ID_RE.test(e.attempt_id) && ID_RE.test(e.unit_id) &&
        ['lesson', 'exam', 'mastery_check'].indexOf(e.kind) >= 0 && isStr(e.started_at, 40) && isStr(e.completed_at, 40) &&
        typeof e.planned_task_count === 'number' && typeof e.answer_count === 'number' &&
        typeof e.first_try_correct_count === 'number' && typeof e.hints_count === 'number' &&
        e.completed === true && Array.isArray(e.evidence) && e.evidence.length <= 100 &&
        e.evidence.every(function (x) { return x && ID_RE.test(x.question_id) && typeof x.first_try_correct === 'boolean'; });
    }

    function importData(text) {
      if (typeof text !== 'string' || text.length > MAX_IMPORT_CHARS) return { ok: false, error: 'Datei ist zu groß (max. 5 MB).' };
      var obj;
      try { obj = JSON.parse(text); } catch (e) { return { ok: false, error: 'Die Datei ist kein gültiges JSON.' }; }
      if (!obj || obj.format !== EXPORT_FORMAT) return { ok: false, error: 'Das ist keine Sicherung von Deutschtraining · Klasse 6.' };
      if (obj.format_version !== EXPORT_FORMAT_VERSION) return { ok: false, error: 'Unbekannte Version der Sicherung.' };
      var d = obj.data;
      if (!d || d.schema_version !== SCHEMA_VERSION || !Array.isArray(d.events) || d.events.length > 20000) return { ok: false, error: 'Die Sicherung hat ein ungültiges Format.' };
      if (!d.events.every(validEvent)) return { ok: false, error: 'Die Sicherung enthält ungültige Ergebnisse. Es wurde nichts geändert.' };
      var drafts = d.drafts && typeof d.drafts === 'object' ? d.drafts : {};
      var draftOk = Object.keys(drafts).every(function (k) { var x = drafts[k]; return ID_RE.test(k) && x && isStr(x.text || '', 20000) && isStr(x.plan || '', 5000); });
      if (!draftOk) return { ok: false, error: 'Die Entwürfe in der Sicherung sind ungültig. Es wurde nichts geändert.' };
      var skills = d.skills && typeof d.skills === 'object' ? d.skills : {};
      var skillsOk = Object.keys(skills).every(function (k) { var s = skills[k]; return ID_RE.test(k) && s && typeof s.stage === 'number' && (s.due === null || isStr(s.due, 40)); });
      if (!skillsOk) return { ok: false, error: 'Die Wiederholungsdaten sind ungültig. Es wurde nichts geändert.' };

      // Sicherheitskopie vor dem Zusammenführen.
      try { storage.setItem(KEYS.backup, JSON.stringify(state)); } catch (e) { return { ok: false, error: 'Sicherheitskopie konnte nicht gespeichert werden. Import abgebrochen.' }; }
      var before = clone(state);
      var rep = { added: 0, same: 0, conflicts: 0, drafts_added: 0, drafts_conflicts: 0, skills_added: 0 };
      var byId = {};
      state.events.forEach(function (e) { byId[e.event_id] = e; });
      d.events.forEach(function (e) {
        var ex = byId[e.event_id];
        if (!ex) { state.events.push(clone(e)); byId[e.event_id] = e; rep.added++; }
        else if (JSON.stringify(ex) === JSON.stringify(e)) rep.same++;
        else rep.conflicts++;
      });
      Object.keys(drafts).forEach(function (k) {
        var x = drafts[k], cur = state.drafts[k];
        var clean = { text: String(x.text || ''), plan: String(x.plan || ''), self_check: (x.self_check && typeof x.self_check === 'object') ? x.self_check : {}, status: ['leer', 'geschrieben', 'selbstgeprueft'].indexOf(x.status) >= 0 ? x.status : 'geschrieben', updated_at: isStr(x.updated_at, 40) ? x.updated_at : null };
        if (!cur || (!cur.text && !cur.plan)) { state.drafts[k] = clean; rep.drafts_added++; }
        else if (cur.text !== clean.text) { cur.imported_alt = clean.text; rep.drafts_conflicts++; }
      });
      Object.keys(skills).forEach(function (k) {
        if (!state.skills[k]) { var s = skills[k]; state.skills[k] = { errors: Number(s.errors) || 0, stage: Math.max(0, Math.min(3, s.stage | 0)), due: s.due, done: !!s.done, reviews: Number(s.reviews) || 0 }; rep.skills_added++; }
      });
      var r = save();
      if (!r.ok) { state = before; return { ok: false, error: 'Speichern fehlgeschlagen (Speicher voll oder gesperrt). Es wurde nichts geändert.' }; }
      return { ok: true, report: rep };
    }

    function resetAll() {
      try { storage.setItem(KEYS.backup, JSON.stringify(state)); } catch (e) { /* weiter */ }
      state = emptyState();
      return save();
    }

    load();
    return {
      SCHEMA_VERSION: SCHEMA_VERSION, KEYS: KEYS, load: load, save: save, get: get, loadProblem: function () { return loadProblem; },
      startAttempt: startAttempt, getAttempt: getAttempt, findOpen: findOpen, discardAttempt: discardAttempt, clearAnswer: clearAnswer,
      markHint: markHint, recordAnswer: recordAnswer, answeredCount: answeredCount, completeAttempt: completeAttempt,
      dueSkills: dueSkills, scheduledSkills: scheduledSkills, saveDraft: saveDraft, setOral: setOral, setSetting: setSetting,
      onComplete: onComplete, exportData: exportData, importData: importData, resetAll: resetAll, newId: newId
    };
  }

  var api = { create: create, SCHEMA_VERSION: SCHEMA_VERSION, KEYS: KEYS, EXPORT_FORMAT: EXPORT_FORMAT };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.DK6Store = api;
})(typeof window !== 'undefined' ? window : this);
