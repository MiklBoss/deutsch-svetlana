/* Deutschtraining · Klasse 6 — Datenbasis und Bausteine für Aufgaben.
 * Klassische Skriptdatei (kein ES-Modul), damit index.html über file:// läuft.
 * Alle Texte, Beispiele und Aufgaben sind eigene Formulierungen.
 *
 * IDs: Lektion  deutsch-klasse6.<modul>.lesson01
 *      Aufgabe  deutsch-klasse6.<modul>.lesson01.question03  (variant_id "v1")
 * Die kurzen IDs (q01 …) stehen fest im Datensatz und hängen NICHT von der Anzeige-
 * reihenfolge ab. Neue Aufgaben nur mit neuer ID anhängen, bestehende IDs nie umnummerieren.
 */
(function (root) {
  'use strict';
  var D = root.DK6Data = root.DK6Data || {};
  D.NS = 'deutsch-klasse6';
  D.MATERIAL_VERSION = '1.0.0';
  D.modules = D.modules || [];
  D.lessons = D.lessons || [];
  D.texts = D.texts || [];
  D.writing = D.writing || [];
  D.oral = D.oral || [];
  D.listening = D.listening || [];
  D.exams = D.exams || [];
  D.mastery = D.mastery || [];

  // h = optionaler Hinweis, e = Erklärung nach der Antwort
  D.mc = function (id, prompt, options, answer, e, h) { return { id: id, type: 'mc', prompt: prompt, options: options, answer: answer, explain: e, hint: h }; };
  // mode 'strict': Groß/klein, Umlaute, ß und Satzzeichen zählen (Rechtschreibung).
  // mode 'loose': Groß/klein und Schlusszeichen egal (Inhaltsfragen). Umlaute zählen immer.
  D.inp = function (id, prompt, accept, e, h, mode) { return { id: id, type: 'input', prompt: prompt, accept: accept, explain: e, hint: h, mode: mode || 'loose' }; };
  D.ord = function (id, prompt, parts, e, h, alt) { return { id: id, type: 'order', prompt: prompt, parts: parts, alt: alt || [], explain: e, hint: h }; };
  D.mat = function (id, prompt, pairs, e, h) { return { id: id, type: 'match', prompt: prompt, pairs: pairs, explain: e, hint: h }; };
  D.mark = function (id, prompt, sentence, answer, e, h) { return { id: id, type: 'mark', prompt: prompt, sentence: sentence, answer: answer, explain: e, hint: h }; };

  D.module = function (m) { D.modules.push(m); };
  // l: {slug, n, title, goal, stage:'basis5'|'neu6', klp, explain, example, rule, A:[5], B:[5]}
  D.lesson = function (l) {
    l.id = D.NS + '.' + l.slug + '.lesson' + String(l.n).padStart(2, '0');
    l.sets = [{ id: 'A', label: 'Übung A', tasks: l.A }, { id: 'B', label: 'Übung B', tasks: l.B }];
    l.sets.forEach(function (s) {
      s.tasks.forEach(function (t) {
        t.qid = l.id + '.question' + t.id.slice(1);
        t.variant = 'v1';
        t.skill = l.id;
      });
    });
    delete l.A; delete l.B;
    D.lessons.push(l);
  };
  // Prüfungs-/Textaufgaben: eigene ID-Räume
  D.bank = function (prefix, tasks, skill) {
    tasks.forEach(function (t) { t.qid = prefix + '.question' + t.id.slice(1); t.variant = 'v1'; t.skill = t.skill || skill || null; });
    return tasks;
  };
})(typeof window !== 'undefined' ? window : globalThis);
