/* Module 04–06: Gedichte · Schreiben · Argumentieren */
(function (D) {
  'use strict';
  var mc = D.mc, inp = D.inp, ord = D.ord, mat = D.mat, mark = D.mark;

  D.module({ n: 4, slug: 'gedichte', title: 'Gedichte', sub: 'Strophen, Reime, Sprachbilder, Vortrag', field: 'Texte' });
  D.module({ n: 5, slug: 'schreiben', title: 'Schreiben', sub: 'Beschreiben, Berichten, Überarbeiten', field: 'Texte · Sprache' });
  D.module({ n: 6, slug: 'argumentieren', title: 'Argumentieren', sub: 'Meinung, Begründung, Gesprächsregeln', field: 'Kommunikation' });

  /* ---------------- 04 GEDICHTE ---------------- */
  var herbst = '<p class="poem">Der Wind fegt übers leere Feld,<br>die Blätter tanzen bunt und weit,<br>er rüttelt an der ganzen Welt<br>und flüstert: Bald ist Winterzeit.</p>';
  D.lesson({
    slug: 'gedichte', n: 1, title: 'Vers, Strophe, Reim', stage: 'basis5',
    klp: 'Texte: Gedichte – formale Gestaltung (Vers, Strophe, Reim) untersuchen',
    goal: 'Du benennst Vers und Strophe und bestimmst Reimschemata.',
    explain: '<p>Eine Zeile im Gedicht heißt <b>Vers</b>. Mehrere Verse bilden eine <b>Strophe</b>. Wörter <b>reimen</b> sich, wenn sie ab dem letzten betonten Vokal gleich klingen (Haus – Maus).</p>' +
      '<table class="mini"><tr><td><b>Paarreim</b></td><td>a a b b</td></tr><tr><td><b>Kreuzreim</b></td><td>a b a b</td></tr><tr><td><b>umarmender Reim</b></td><td>a b b a</td></tr></table>',
    example: herbst + '<p>Feld (a) – weit (b) – Welt (a) – Winterzeit (b) → <b>Kreuzreim</b>, eine Strophe mit vier Versen.</p>',
    rule: 'Vers = Zeile, Strophe = Abschnitt. aabb Paarreim · abab Kreuzreim · abba umarmender Reim.',
    A: [
      mc('q01', 'Wie nennt man eine Zeile in einem Gedicht?', ['Vers', 'Strophe', 'Reim', 'Absatz'], 0,
        'Eine Gedichtzeile ist ein <b>Vers</b>. Die Strophe ist eine Gruppe von Versen.'),
      mc('q02', herbst + 'Welches Reimschema hat die Strophe?', ['Kreuzreim (abab)', 'Paarreim (aabb)', 'umarmender Reim (abba)', 'kein Reim'], 0,
        'Feld/Welt und weit/Winterzeit reimen sich über Kreuz: a b a b.', 'Vergleiche Vers 1 mit Vers 3.'),
      mat('q03', 'Ordne zu.', [['a a b b', 'Paarreim'], ['a b a b', 'Kreuzreim'], ['a b b a', 'umarmender Reim']],
        'Gleiche Buchstaben bedeuten: Diese Verse reimen sich.'),
      inp('q04', 'Finde ein Reimwort zu <b>Haus</b>. Es ist ein kleines Tier.', ['Maus', 'Laus', 'die Maus', 'die Laus'],
        '<b>Maus</b> reimt sich auf Haus: Ab dem Vokal klingen beide gleich (-aus).'),
      mc('q05', '<p class="poem">Die Sonne lacht am Himmelszelt,<br>sie wärmt die weite, grüne Welt.<br>Ein Vogel singt im Apfelbaum,<br>die Wiese liegt in einem Traum.</p>Welches Reimschema liegt vor?', ['Paarreim (aabb)', 'Kreuzreim (abab)', 'umarmender Reim (abba)', 'kein Reim'], 0,
        'Himmelszelt/Welt und Apfelbaum/Traum reimen sich paarweise: a a b b.')
    ],
    B: [
      mc('q06', 'Ein Gedicht hat 12 Verse. Jede Strophe hat 4 Verse. Wie viele Strophen hat es?', ['3', '4', '12', '16'], 0,
        '12 Verse ÷ 4 Verse pro Strophe = 3 Strophen.'),
      inp('q07', 'Bestimme das Reimschema mit Kleinbuchstaben:<br>Licht – Wald – Gedicht – kalt', ['abab', 'a b a b'],
        'Licht/Gedicht = a, Wald/kalt = b → <b>abab</b> (Kreuzreim).', 'Gib dem ersten Reimklang den Buchstaben a.'),
      mark('q08', 'Tippe die zwei Wörter an, die sich reimen.', 'Der Mond scheint hell, der Bach fließt schnell.', [3, 7],
        'hell – schnell: Ab dem Vokal klingen beide gleich (-ell).'),
      mc('q09', 'Welches Schema ist ein <b>umarmender Reim</b>?', ['abba', 'aabb', 'abab', 'abcd'], 0,
        'Beim umarmenden Reim „umarmen“ die a-Verse die b-Verse: a b b a.'),
      mc('q10', 'Welches Wort reimt sich auf <b>Schnee</b>?', ['See', 'Schnecke', 'Schnur', 'Weg'], 0,
        'Schnee – See: gleicher Klang ab dem Vokal (-ee).')
    ]
  });

  D.lesson({
    slug: 'gedichte', n: 2, title: 'Sprachbilder und Gedichtvortrag', stage: 'neu6',
    klp: 'Texte/Sprache: sprachliche Bilder beschreiben; Kommunikation: Gedichte gestaltend vortragen',
    goal: 'Du erkennst Vergleich, Personifikation und Metapher und trägst ein Gedicht wirkungsvoll vor.',
    explain: '<ul><li><b>Vergleich</b> (mit „wie“/„als ob“): <i>schnell wie der Blitz</i></li><li><b>Personifikation</b>: Dinge oder Natur handeln wie Menschen: <i>Die Sonne lacht.</i></li><li><b>Metapher</b>: ein Bild ohne „wie“: <i>Mein Zimmer ist ein Schlachtfeld.</i></li><li><b>Lautmalerei</b>: <i>plitsch, platsch</i></li></ul>' +
      '<p><b>Vortrag:</b> deutlich sprechen, Pausen an Satzzeichen, wichtige Wörter betonen, Tempo passend zur Stimmung, Blickkontakt.</p>',
    example: '<p class="ex">„Der Nebel <mark>kriecht</mark> über die Wiese.“ → Personifikation: Nebel kann nicht kriechen; das Bild zeigt, wie langsam und dicht er ist.</p>',
    rule: 'Vergleich: „wie“. Personifikation: Ding handelt wie ein Mensch. Metapher: Bild ohne „wie“.',
    A: [
      mc('q01', '„Der Mond ist wie eine silberne Münze.“ Welches Sprachbild ist das?', ['Vergleich', 'Personifikation', 'Metapher', 'Lautmalerei'], 0,
        'Das Wort „wie“ zeigt den Vergleich an.'),
      mc('q02', '„Die Sonne lacht vom Himmel.“ Welches Sprachbild ist das?', ['Personifikation', 'Vergleich', 'Reim', 'Lautmalerei'], 0,
        'Lachen können nur Menschen. Die Sonne wird vermenschlicht → Personifikation.'),
      mat('q03', 'Ordne das Sprachbild dem Beispiel zu.', [['Vergleich', 'Er ist schnell wie der Blitz.'], ['Personifikation', 'Die Bäume flüstern im Wind.'], ['Metapher', 'Mein Zimmer ist ein Schlachtfeld.'], ['Lautmalerei', 'Der Regen macht plitsch, platsch.']],
        'Achte auf „wie“ (Vergleich), menschliche Tätigkeiten (Personifikation) und Klangwörter (Lautmalerei).'),
      inp('q04', 'Ergänze den Vergleich: „Der Schnee war weiß ___ Zucker.“', ['wie'],
        'Vergleiche bildet man mit <b>wie</b>.'),
      mc('q05', 'Was hilft beim Gedichtvortrag?', ['an Satzzeichen kurze Pausen machen', 'so schnell wie möglich sprechen', 'leise auf das Blatt schauen', 'jedes Wort gleich betonen'], 0,
        'Pausen gliedern den Text. So können Zuhörende folgen.')
    ],
    B: [
      mc('q06', '„Mein Bruder ist ein Murmeltier – er schläft bis mittags.“ Welches Sprachbild ist das?', ['Metapher', 'Vergleich', 'Personifikation', 'Lautmalerei'], 0,
        'Ohne „wie“ wird der Bruder direkt „ein Murmeltier“ genannt → Metapher.'),
      mark('q07', 'Tippe das Wort an, das den Satz zu einer Personifikation macht.', 'Die alte Uhr erzählt von früheren Zeiten.', [3],
        'Erzählen ist eine menschliche Tätigkeit. Die Uhr wird vermenschlicht.'),
      mc('q08', 'Was bedeutet das Bild „Die Stadt schläft“?', ['Es ist ruhig in der Stadt, meist nachts.', 'Die Häuser haben Betten.', 'Die Stadt ist krank.', 'In der Stadt wohnt niemand.'], 0,
        'Sprachbilder versteht man über die Eigenschaft, um die es geht: Schlafen = Ruhe.'),
      mc('q09', 'Woran erkennst du einen Vergleich?', ['an „wie“ oder „als ob“', 'an einem Reim', 'an einem Ausrufezeichen', 'an einem Nomen am Satzanfang'], 0,
        'Vergleichswörter sind „wie“ und „als ob“.'),
      mat('q10', 'Warum hilft diese Vortragsregel?', [['Pausen machen', 'Die Zuhörenden können folgen.'], ['Blickkontakt halten', 'Das Publikum fühlt sich angesprochen.'], ['wichtige Wörter betonen', 'Die Stimmung wird hörbar.'], ['deutlich sprechen', 'Jedes Wort wird verstanden.']],
        'Ein guter Vortrag denkt an die Zuhörenden.')
    ]
  });

  /* ---------------- 05 SCHREIBEN ---------------- */
  D.lesson({
    slug: 'schreiben', n: 1, title: 'Gegenstände und Vorgänge beschreiben', stage: 'basis5',
    klp: 'Texte/Sprache: sachlich beschreiben; Fachbegriffe und Präsens verwenden',
    goal: 'Du beschreibst genau, sachlich und in sinnvoller Reihenfolge.',
    explain: '<p><b>Gegenstandsbeschreibung:</b> erst der <b>Gesamteindruck</b> (Was? Größe, Form, Farbe), dann Einzelheiten von oben nach unten oder von außen nach innen. Genaue Adjektive (rechteckig, gestreift) und Fachbegriffe.</p>' +
      '<p><b>Vorgangsbeschreibung</b> (Anleitung): zuerst die <b>Materialien</b>, dann die Schritte in der richtigen Reihenfolge. Verknüpfungswörter: <i>zuerst, danach, anschließend, zum Schluss</i>.</p><p>Beide: <b>Präsens</b>, sachlich, keine Gefühle.</p>',
    example: '<p class="ex">Der Turnbeutel ist <mark>dunkelgrün</mark>, etwa 40 cm hoch und <mark>rechteckig</mark>. Oben hat er zwei schwarze <mark>Kordeln</mark>. Vorne ist ein gelber Stern aufgenäht.</p>',
    rule: 'Beschreiben: Präsens, sachlich, Gesamteindruck → Einzelheiten. Anleitung: Material → Schritte.',
    A: [
      mc('q01', 'In welcher Zeitform schreibt man eine Beschreibung?', ['Präsens', 'Präteritum', 'Futur', 'Plusquamperfekt'], 0,
        'Beschreibungen gelten jetzt und immer: Der Becher <b>ist</b> rot.'),
      ord('q02', 'Bringe die Schritte der Anleitung „Kresse säen“ in die richtige Reihenfolge.', ['Zuerst legst du Watte in eine Schale.', 'Danach machst du die Watte nass.', 'Anschließend streust du die Samen darauf.', 'Zum Schluss stellst du die Schale ans Fenster.'],
        'Die Verknüpfungswörter zeigen die Reihenfolge: zuerst → danach → anschließend → zum Schluss.'),
      mc('q03', 'Welcher Satz passt in eine sachliche Gegenstandsbeschreibung?', ['Der Rucksack ist dunkelblau und hat zwei seitliche Netztaschen.', 'Mein Rucksack ist total cool!!!', 'Ich habe ihn von Oma, und sie ist super.', 'Gestern war der Rucksack noch da.'], 0,
        'Sachlich heißt: genaue Merkmale statt Gefühle oder Geschichten.'),
      inp('q04', 'Setze ein passendes Verknüpfungswort für einen späteren Schritt ein:<br>„___ faltest du das Papier in der Mitte.“', ['Danach', 'Dann', 'Anschließend', 'Nun', 'Als Nächstes', 'Jetzt', 'Danach faltest du das Papier in der Mitte.'],
        'Passende Wörter sind z. B. <b>danach, dann, anschließend, nun, als Nächstes</b>.'),
      mc('q05', 'Womit beginnt eine Gegenstandsbeschreibung?', ['mit dem Gesamteindruck: Was ist es, wie groß, welche Farbe?', 'mit dem kleinsten Detail', 'mit dem Preis', 'mit einer spannenden Einleitung'], 0,
        'Der Leser soll sich zuerst das Ganze vorstellen können.')
    ],
    B: [
      mc('q06', 'Was gehört an den Anfang einer Vorgangsbeschreibung?', ['eine Liste der Materialien', 'die Lösung', 'ein Witz', 'das Datum'], 0,
        'Wer etwas nachmachen will, muss zuerst wissen, was er braucht.'),
      inp('q07', 'Setze das Verb ins Präsens: „Der Becher (haben) einen roten Henkel.“', ['hat'],
        'haben → er/sie/es <b>hat</b>.'),
      mc('q08', 'Welches Adjektiv beschreibt die Form genau?', ['rechteckig', 'schön', 'toll', 'normal'], 0,
        '„rechteckig“ kann man sich vorstellen. „Schön“ ist eine Bewertung.'),
      mat('q09', 'Ordne dem Fachbegriff seine Bedeutung zu.', [['Reißverschluss', 'schließt die Tasche'], ['Henkel', 'Griff am Becher'], ['Schnürsenkel', 'bindet den Schuh zu'], ['Display', 'Bildschirm eines Geräts']],
        'Fachbegriffe machen Beschreibungen kurz und genau.'),
      mc('q10', 'Warum schreibt man in einer Wegbeschreibung „An der Ampel biegst du links ab“ statt „irgendwo links“?', ['Damit man den Weg genau findet.', 'Weil es länger klingt.', 'Weil Ampeln immer links sind.', 'Damit es spannender wird.'], 0,
        'Beschreibungen müssen so genau sein, dass jemand ohne Hilfe zurechtkommt.')
    ]
  });

  D.lesson({
    slug: 'schreiben', n: 2, title: 'Berichten und Texte überarbeiten', stage: 'neu6',
    klp: 'Texte: sachlich berichten (W-Fragen); Texte kriteriengeleitet überarbeiten',
    goal: 'Du schreibst sachlich mit W-Fragen im Präteritum und überarbeitest Texte mit Proben.',
    explain: '<p>Ein <b>Bericht</b> beantwortet die <b>W-Fragen</b>: Wer? Was? Wann? Wo? Wie? Warum? Welche Folgen? – sachlich, im <b>Präteritum</b>, in zeitlicher Reihenfolge, ohne Gefühle und ohne wörtliche Rede.</p>' +
      '<p><b>Überarbeiten:</b> gleiche Satzanfänge vermeiden, mit der <b>Ersatzprobe</b> Wiederholungen ersetzen (Lina → sie), fehlende W-Fragen ergänzen, zuletzt Rechtschreibung prüfen.</p>',
    example: '<p class="ex"><mark>Am Dienstag gegen 10 Uhr</mark> (Wann) <mark>stürzte</mark> (Präteritum) <mark>ein Schüler der Klasse 6a</mark> (Wer) <mark>auf dem Schulhof</mark> (Wo) vom Klettergerüst (Was), <mark>weil die Sprossen nass waren</mark> (Warum).</p>',
    rule: 'Bericht: W-Fragen, Präteritum, sachlich. Überarbeiten: Satzanfänge variieren, Ersatzprobe.',
    A: [
      mc('q01', 'In welcher Zeitform schreibt man einen Bericht?', ['Präteritum', 'Präsens', 'Futur', 'Imperativ'], 0,
        'Ein Bericht erzählt von etwas Vergangenem: Der Bus <b>fuhr</b> ab.'),
      mat('q02', 'Ordne der W-Frage die Information zu.', [['Wer?', 'zwei Schüler der Klasse 6a'], ['Wann?', 'am Dienstag gegen 10 Uhr'], ['Wo?', 'auf dem Schulhof'], ['Was?', 'Ein Schüler stürzte vom Klettergerüst.']],
        'Die W-Fragen sind das Gerüst eines Berichts.'),
      mc('q03', 'Welcher Satz gehört <b>nicht</b> in einen Bericht?', ['Das war voll gruselig, ich hatte Riesenangst!', 'Der Rettungswagen kam um 10.20 Uhr.', 'Die Lehrerin leistete Erste Hilfe.', 'Der Schüler brach sich den Arm.'], 0,
        'Gefühle und Umgangssprache passen nicht in einen sachlichen Bericht.'),
      inp('q04', 'Setze ins Präteritum: „Der Bus (abfahren) um 8 Uhr.“ Schreibe die zwei Wörter, die im Satz fehlen: „Der Bus ___ um 8 Uhr ___.“', ['fuhr ab', 'fuhr … ab', 'fuhr, ab'],
        '„abfahren“ ist trennbar: Der Bus <b>fuhr</b> um 8 Uhr <b>ab</b>.', 'Präteritum von fahren: fuhr.'),
      mc('q05', '„Dann gingen wir in den Park. Dann spielten wir Fußball. Dann regnete es.“<br>Welche Überarbeitung ist am besten?', ['Zuerst gingen wir in den Park. Dort spielten wir Fußball. Plötzlich begann es zu regnen.', 'Dann gingen wir in den Park, dann spielten wir Fußball, dann regnete es.', 'Wir gingen. Wir spielten. Es regnete.', 'Dann, dann, dann – es regnete.'], 0,
        'Unterschiedliche Satzanfänge (zuerst, dort, plötzlich) machen den Text lesbarer.')
    ],
    B: [
      mc('q06', 'Welche W-Frage beantwortet „weil der Boden nass war“?', ['Warum?', 'Wann?', 'Wo?', 'Wer?'], 0,
        '„weil“ leitet einen Grund ein → Warum?'),
      ord('q07', 'Bilde einen Berichtssatz.', ['Am', 'Freitag', 'fand', 'in', 'der', 'Aula', 'ein', 'Vorlesewettbewerb', 'statt.'],
        'Im Aussagesatz steht das Verb an zweiter Stelle; die anderen Satzglieder können wandern.', null,
        [['In', 'der', 'Aula', 'fand', 'am', 'Freitag', 'ein', 'Vorlesewettbewerb', 'statt.'], ['Ein', 'Vorlesewettbewerb', 'fand', 'am', 'Freitag', 'in', 'der', 'Aula', 'statt.']]),
      mc('q08', 'Wie heißt die Probe, bei der du ein wiederholtes Wort durch ein anderes ersetzt?', ['Ersatzprobe', 'Umstellprobe', 'Weglassprobe', 'Klangprobe'], 0,
        'Bei der <b>Ersatzprobe</b> ersetzt du z. B. ein Nomen durch ein Pronomen.'),
      inp('q09', 'Ersetze die Wiederholung durch ein Pronomen:<br>„Lina fand einen Hund. ___ brachte ihn ins Tierheim.“', ['Sie'],
        'Lina → <b>Sie</b>. So vermeidest du Wiederholungen.'),
      mc('q10', '„Am Montag um 9 Uhr stürzte ein Schüler.“ Welche Information fehlt noch?', ['wo es passierte', 'wann es passierte', 'wer betroffen war', 'was passierte'], 0,
        'Wann (Montag, 9 Uhr), wer (ein Schüler) und was (stürzte) stehen schon da. Es fehlt: Wo?')
    ]
  });

  /* ---------------- 06 ARGUMENTIEREN ---------------- */
  D.lesson({
    slug: 'argumentieren', n: 1, title: 'Meinung, Begründung, Beispiel', stage: 'neu6',
    klp: 'Kommunikation/Texte: eigene Meinung begründen; argumentative Texte unterscheiden',
    goal: 'Du baust überzeugende Argumente aus Meinung, Begründung und Beispiel.',
    explain: '<p>Ein vollständiges <b>Argument</b> hat drei Teile:</p><p class="formula"><span class="tag t1">Meinung</span> + <span class="tag t2">Begründung</span> + <span class="tag t3">Beispiel</span></p>' +
      '<p>Begründungen leitest du mit <b>weil, da, denn</b> ein. Achtung: Nach <b>weil</b> und <b>da</b> steht das Verb am Ende, nach <b>denn</b> an zweiter Stelle.</p>',
    example: '<p class="ex"><span class="tag t1">Ich finde, wir sollten einen Schulgarten anlegen,</span> <span class="tag t2">weil wir dort viel über Pflanzen lernen.</span> <span class="tag t3">Zum Beispiel könnten wir beobachten, wie aus Samen Bohnen wachsen.</span></p>',
    rule: 'Argument = Meinung + Begründung (weil/da/denn) + Beispiel.',
    A: [
      mat('q01', 'Ordne zu.', [['Meinung', 'Ich finde, wir sollten einen Schulgarten anlegen.'], ['Begründung', 'Dort können wir viel über Pflanzen lernen.'], ['Beispiel', 'Wir könnten beobachten, wie aus Samen Bohnen wachsen.']],
        'Die Meinung sagt, was du willst. Die Begründung sagt, warum. Das Beispiel macht es anschaulich.'),
      mc('q02', 'Welcher Satz enthält eine Begründung?', ['Ich möchte eine Katze, weil ich mich gern um Tiere kümmere.', 'Ich möchte eine Katze.', 'Katzen haben Fell.', 'Meine Nachbarin hat zwei Katzen.'], 0,
        '„weil“ leitet eine Begründung ein.'),
      ord('q03', 'Bilde ein Argument mit Begründung.', ['Wir', 'brauchen', 'mehr', 'Mülleimer,', 'weil', 'der', 'Schulhof', 'oft', 'schmutzig', 'ist.'],
        'Nach „weil“ steht das Verb („ist“) am Ende.'),
      inp('q04', 'Ergänze eine passende Konjunktion, nach der das Verb am Ende steht:<br>„Ich bin gegen Hausaufgaben am Wochenende, ___ Familien dann Zeit füreinander brauchen.“', ['weil', 'da'],
        'Mit <b>weil</b> oder <b>da</b> steht das Verb („brauchen“) am Ende.'),
      mc('q05', 'Begründung: „Lesen erweitert den Wortschatz.“ Welches Beispiel passt?', ['Aus einem Tierbuch lernt man Wörter wie „Revier“ oder „Rudel“.', 'Bücher sind manchmal teuer.', 'Ich lese gern im Bett.', 'Die Bibliothek ist montags zu.'], 0,
        'Das Beispiel muss die Begründung beweisen: neue Wörter durch Lesen.')
    ],
    B: [
      mc('q06', 'Welche Begründung ist <b>schwach</b>?', ['Weil das eben so ist.', 'Weil Bewegung die Konzentration verbessert.', 'Weil im Bus weniger Abgase pro Person entstehen.', 'Weil so mehr Kinder mitmachen können.'], 0,
        '„Weil das eben so ist“ erklärt nichts. Eine gute Begründung nennt einen nachvollziehbaren Grund.'),
      mc('q07', 'Welcher Satz ist richtig gebaut?', ['Ich esse gern Obst, denn es ist gesund.', 'Ich esse gern Obst, denn es gesund ist.', 'Ich esse gern Obst, weil es ist gesund.', 'Ich esse gern Obst weil, es gesund ist.'], 0,
        'Nach „denn“ steht das Verb an zweiter Stelle. Nach „weil“ stünde es am Ende: „weil es gesund ist“.'),
      mat('q08', 'Wozu dient der Satzanfang?', [['Ich bin der Meinung, dass …', 'Meinung nennen'], ['Ein wichtiger Grund ist, …', 'begründen'], ['Zum Beispiel …', 'Beispiel geben'], ['Zusammenfassend …', 'Schluss formulieren']],
        'Diese Satzanfänge helfen dir, Argumente klar zu gliedern.'),
      inp('q09', 'Verbinde zu einem Satz mit „weil“: „Wir sollten Fahrrad fahren. Das ist gut für die Umwelt.“', ['Wir sollten Fahrrad fahren, weil das gut für die Umwelt ist.', 'Wir sollten Fahrrad fahren, weil es gut für die Umwelt ist.', 'Wir sollten Fahrrad fahren, weil Fahrradfahren gut für die Umwelt ist.'],
        'Komma vor „weil“, Verb ans Ende: …, <b>weil</b> das gut für die Umwelt <b>ist</b>.', 'Vergiss das Komma vor „weil“ nicht.'),
      mc('q10', 'Meinung: „Handys sollten in der Pause erlaubt sein.“ Welcher Satz ist ein <b>Gegenargument</b>?', ['Ohne Handy spielen und reden die Kinder mehr miteinander.', 'Mit dem Handy kann man Musik hören.', 'Viele Kinder haben ein Handy.', 'Handys sind praktisch.'], 0,
        'Ein Gegenargument spricht gegen die Meinung.')
    ]
  });

  D.lesson({
    slug: 'argumentieren', n: 2, title: 'Gesprächsregeln und höflicher Widerspruch', stage: 'neu6',
    klp: 'Kommunikation: Gesprächsregeln entwickeln, aktiv zuhören, gelingende und misslingende Kommunikation unterscheiden',
    goal: 'Du hältst Gesprächsregeln ein, hörst aktiv zu und widersprichst höflich.',
    explain: '<ul><li>andere <b>ausreden lassen</b>, beim Thema bleiben</li><li><b>aktiv zuhören</b>: nachfragen („Meinst du …?“) und zusammenfassen („Du sagst also …“)</li><li><b>Ich-Botschaften</b> statt Vorwürfe: „Ich ärgere mich, wenn …“ statt „Du machst immer …“</li><li><b>höflich widersprechen</b>: „Ich verstehe deinen Punkt, aber …“</li></ul>',
    example: '<p class="ex">Ben: „Wir sollten ins Kino gehen.“<br>Aylin: „Ich verstehe, dass du den Film sehen willst. <mark>Aber</mark> bei dem schönen Wetter fände ich den Kletterpark besser, <mark>weil</mark> wir uns dann bewegen.“</p>',
    rule: 'Ausreden lassen, nachfragen, Ich-Botschaften, „Ich verstehe …, aber …“.',
    A: [
      mc('q01', 'Welche Gesprächsregel ist wichtig?', ['Ich lasse andere ausreden.', 'Wer am lautesten ist, hat recht.', 'Ich wechsle oft das Thema.', 'Ich höre nur meinen Freunden zu.'], 0,
        'Ausreden lassen ist die Grundlage für ein faires Gespräch.'),
      mc('q02', 'Welche Antwort widerspricht <b>höflich</b>?', ['Ich verstehe deinen Punkt, aber ich sehe das anders, weil …', 'Das ist doch Quatsch.', 'Du hast keine Ahnung.', 'Egal, ich habe recht.'], 0,
        'Höflicher Widerspruch erkennt die andere Meinung an und begründet die eigene.'),
      mat('q03', 'Ordne die Gesprächstechnik dem Beispiel zu.', [['nachfragen', 'Meinst du damit, dass …?'], ['zusammenfassen', 'Du sagst also, dass …'], ['Ich-Botschaft', 'Ich ärgere mich, wenn ich unterbrochen werde.'], ['zustimmen und ergänzen', 'Da hast du recht, außerdem …']],
        'Mit diesen Techniken zeigst du, dass du wirklich zuhörst.'),
      mc('q04', 'Welcher Satz ist eine <b>Ich-Botschaft</b>?', ['Ich fühle mich übergangen, wenn niemand meine Idee anhört.', 'Du hörst nie zu!', 'Ihr seid alle gemein.', 'Hör endlich auf!'], 0,
        'Ich-Botschaften beschreiben das eigene Gefühl, ohne den anderen anzugreifen.'),
      mc('q05', 'Was bedeutet <b>aktives Zuhören</b>?', ['aufmerksam zuhören, nachfragen und das Gehörte wiedergeben', 'nebenbei aufs Handy schauen', 'sofort die eigene Meinung sagen', 'nur nicken'], 0,
        'Aktiv zuhören heißt: zeigen, dass man verstanden hat – oder nachfragen.')
    ],
    B: [
      mc('q06', 'In der Gruppe reden drei Kinder gleichzeitig. Was hilft?', ['eine Rednerliste führen oder einen Sprechstein weitergeben', 'noch lauter reden', 'den Raum verlassen', 'ein Kind bestimmt allein'], 0,
        'Eine Rednerliste sorgt dafür, dass alle nacheinander drankommen.'),
      mc('q07', 'Welche Ich-Botschaft passt zu „Du nimmst immer meine Stifte!“?', ['Ich ärgere mich, wenn meine Stifte ohne Fragen weg sind.', 'Du bist ein Dieb!', 'Ich nehme jetzt deine Stifte.', 'Immer du!'], 0,
        'Die Ich-Botschaft nennt das Gefühl und die Situation – ohne Vorwurf.'),
      mc('q08', 'Wann ist ein Gespräch <b>misslungen</b>?', ['wenn alle durcheinanderreden und am Ende niemand weiß, was beschlossen wurde', 'wenn alle zu Wort kommen', 'wenn man sich auf eine Lösung einigt', 'wenn Fragen gestellt werden'], 0,
        'Ein Gespräch gelingt, wenn man sich versteht und zu einem Ergebnis kommt.'),
      mark('q09', 'Tippe das Wort an, mit dem der Einwand eingeleitet wird.', 'Deine Idee ist gut, aber wir haben dafür zu wenig Zeit.', [4],
        '„aber“ leitet den Einwand ein. Vorher wird die Idee anerkannt – das wirkt höflich.'),
      ord('q10', 'Bringe die Schritte im Klassenrat in eine sinnvolle Reihenfolge.', ['Das Problem wird genannt.', 'Alle sagen ihre Meinung.', 'Lösungen werden gesammelt.', 'Die Klasse stimmt ab.'],
        'Erst verstehen, dann Lösungen suchen, dann entscheiden.')
    ]
  });
})(window.DK6Data);
