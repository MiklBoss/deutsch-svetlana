/* Deutschtraining · Klasse 6 — Antwortprüfung (rein, ohne DOM).
 * Läuft im Browser (window.DK6Check) und in Node (module.exports) für Tests.
 * Aufgabentypen: mc, input, order, match, mark.
 */
(function (root) {
  'use strict';

  // Unicode NFC, äußere Leerzeichen weg, innere Leerzeichen zusammenfassen.
  function normBasic(s) {
    return String(s == null ? '' : s).normalize('NFC').replace(/[ \s]+/g, ' ').trim();
  }

  // Für Inhaltsfragen (nicht Rechtschreibung): Groß/klein und Satzzeichen am Ende egal.
  // Umlaute und ß werden NIE angeglichen.
  function normLoose(s) {
    return normBasic(s).replace(/[.!?;:,]+$/g, '').replace(/^["„“'»«]+|["„“'»«]+$/g, '').trim().toLowerCase();
  }

  function isEmpty(task, value) {
    if (value == null) return true;
    switch (task.type) {
      case 'mc': return typeof value !== 'number';
      case 'input': return normBasic(value) === '';
      case 'order': return !Array.isArray(value) || value.length !== task.parts.length;
      case 'match': return !Array.isArray(value) || value.length !== task.pairs.length || value.some(function (v) { return v == null || v === ''; });
      case 'mark': return !Array.isArray(value) || value.length === 0;
      default: return true;
    }
  }

  function orderString(task, idxs) {
    return idxs.map(function (i) { return task.parts[i]; }).join(' ');
  }

  // Liefert true/false. Leere Antworten liefern null (nicht gewertet).
  function grade(task, value) {
    if (isEmpty(task, value)) return null;
    switch (task.type) {
      case 'mc':
        return value === task.answer;
      case 'input': {
        var strict = task.mode === 'strict';
        var f = strict ? normBasic : normLoose;
        var given = f(value);
        return task.accept.some(function (a) { return f(a) === given; });
      }
      case 'order': {
        var s = normBasic(orderString(task, value));
        var accepted = [task.parts.join(' ')].concat((task.alt || []).map(function (a) { return Array.isArray(a) ? a.join(' ') : a; }));
        return accepted.some(function (a) { return normBasic(a) === s; });
      }
      case 'match':
        // value[i] = Index der rechten Seite, die links i zugeordnet wurde.
        return value.every(function (v, i) { return Number(v) === i; });
      case 'mark': {
        var a = value.slice().sort(function (x, y) { return x - y; });
        var b = task.answer.slice().sort(function (x, y) { return x - y; });
        return a.length === b.length && a.every(function (v, i) { return v === b[i]; });
      }
    }
    return false;
  }

  // Lesbare Musterlösung (Text) für Rückmeldung.
  function solutionText(task) {
    switch (task.type) {
      case 'mc': return task.options[task.answer];
      case 'input': return task.accept[0];
      case 'order': return task.parts.join(' ');
      case 'match': return task.pairs.map(function (p) { return p[0] + ' → ' + p[1]; }).join(' · ');
      case 'mark': {
        var w = task.sentence.split(' ');
        return task.answer.map(function (i) { return w[i]; }).join(', ');
      }
    }
    return '';
  }

  // Strukturierte, serialisierbare Antwort für evidence.
  function describeAnswer(task, value) {
    if (value == null) return null;
    switch (task.type) {
      case 'mc': return { option_index: value, option_text: task.options[value] };
      case 'input': return { text: normBasic(value) };
      case 'order': return { sequence: value.slice(), text: orderString(task, value) };
      case 'match': return { mapping: value.map(Number) };
      case 'mark': return { tokens: value.slice().sort(function (x, y) { return x - y; }) };
    }
    return null;
  }

  // Deterministischer Zufall (Mulberry32) aus String-Seed.
  function seeded(seed) {
    var h = 1779033703 ^ String(seed).length;
    for (var i = 0; i < String(seed).length; i++) {
      h = Math.imul(h ^ String(seed).charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    var a = h >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffledIndices(n, seed) {
    var r = seeded(seed), arr = [];
    for (var i = 0; i < n; i++) arr.push(i);
    for (var j = n - 1; j > 0; j--) {
      var k = Math.floor(r() * (j + 1)); var t = arr[j]; arr[j] = arr[k]; arr[k] = t;
    }
    // Bei Reihenfolge-Aufgaben nie schon die richtige Lösung anzeigen.
    if (n > 1 && arr.every(function (v, i) { return v === i; })) { arr.push(arr.shift()); }
    return arr;
  }

  var api = { normBasic: normBasic, normLoose: normLoose, isEmpty: isEmpty, grade: grade,
    solutionText: solutionText, describeAnswer: describeAnswer, seeded: seeded, shuffledIndices: shuffledIndices };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.DK6Check = api;
})(typeof window !== 'undefined' ? window : this);
