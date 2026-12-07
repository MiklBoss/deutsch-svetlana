/* Module 10–12: Satzbau · Rechtschreibung · Kommunikation und Medien */
(function (D) {
  'use strict';
  var mc = D.mc, inp = D.inp, ord = D.ord, mat = D.mat, mark = D.mark;

  D.module({ n: 10, slug: 'satzbau', title: 'Satzbau', sub: 'Haupt- und Nebensatz, wörtliche Rede', field: 'Sprache' });
  D.module({ n: 11, slug: 'rechtschreibung', title: 'Rechtschreibung', sub: 'Groß/klein, s-Laute, Strategien', field: 'Sprache' });
  D.module({ n: 12, slug: 'medien', title: 'Kommunikation und Medien', sub: 'Nachrichten, Quellen, Vergleichen', field: 'Kommunikation · Medien' });

  /* ---------------- 10 SATZBAU ---------------- */
  D.lesson({
    slug: 'satzbau', n: 1, title: 'Hauptsatz, Nebensatz, Komma', stage: 'neu6',
    klp: 'Sprache: Satzarten und Satzgefüge unterscheiden; Kommas im Satzgefüge setzen',
    goal: 'Du unterscheidest Haupt- und Nebensatz und setzt das Komma richtig.',
    explain: '<p><b>Hauptsatz</b>: gebeugtes Verb an 2. Stelle. <i>Ich bleibe zu Hause.</i></p>' +
      '<p><b>Nebensatz</b>: beginnt mit einer Konjunktion wie <b>weil, dass, wenn, als, obwohl, nachdem</b> – das gebeugte Verb steht <b>am Ende</b>. Er kann nicht allein stehen.</p>' +
      '<p class="formula">Hauptsatz<b>,</b> weil Nebensatz <span class="verb-end">Verb</span>.</p><p>Zwischen Haupt- und Nebensatz steht <b>immer ein Komma</b>.</p>',
    example: '<p class="ex">Ich bleibe zu Hause<mark>,</mark> <mark>weil</mark> ich erkältet <mark>bin</mark>.<br><mark>Wenn</mark> es regnet<mark>,</mark> nehmen wir den Bus.</p>',
    rule: 'Nebensatz: Konjunktion vorn, Verb am Ende, Komma dazwischen.',
    A: [
      mc('q01', 'Woran erkennst du einen Nebensatz?', ['Das gebeugte Verb steht am Ende.', 'Er ist immer länger als der Hauptsatz.', 'Er beginnt mit einem Nomen.', 'Er endet mit einem Fragezeichen.'], 0,
        'Im Nebensatz rutscht das gebeugte Verb ans Ende: …, weil ich erkältet <b>bin</b>.'),
      mark('q02', 'Tippe die Konjunktion an, die den Nebensatz einleitet.', 'Ich bleibe zu Hause, weil ich erkältet bin.', [4],
        '„weil“ leitet den Nebensatz ein.'),
      inp('q03', 'Schreibe den Satz mit Komma ab: „Ich weiß dass du recht hast.“', ['Ich weiß, dass du recht hast.', 'Ich weiß, dass du Recht hast.'],
        'Vor „dass“ steht ein Komma: Ich weiß<b>,</b> dass du recht hast.', 'Vor welcher Konjunktion beginnt der Nebensatz?', 'strict'),
      mc('q04', 'Welcher Satz besteht aus Hauptsatz und Nebensatz?', ['Wenn es regnet, nehmen wir den Bus.', 'Es regnet, und wir nehmen den Bus.', 'Es regnet.', 'Nimm den Bus!'], 0,
        '„Wenn es regnet“ ist ein Nebensatz (Verb am Ende).'),
      ord('q05', 'Bilde einen Satz mit Nebensatz.', ['Wir', 'gingen', 'raus,', 'obwohl', 'es', 'kalt', 'war.'],
        'Nach „obwohl“ steht das Verb am Ende: … obwohl es kalt <b>war</b>.')
    ],
    B: [
      mc('q06', 'Wo fehlt das Komma? „Als die Glocke läutete rannten alle auf den Hof.“', ['nach „läutete“', 'nach „Als“', 'nach „Glocke“', 'nach „alle“'], 0,
        'Der Nebensatz „Als die Glocke läutete“ endet mit dem Verb. Danach kommt das Komma.'),
      inp('q07', 'Schreibe den Satz mit Komma ab: „Er kam zu spät weil der Bus Verspätung hatte.“', ['Er kam zu spät, weil der Bus Verspätung hatte.'],
        'Komma vor „weil“: Er kam zu spät<b>,</b> weil …', null, 'strict'),
      mc('q08', 'Welches Wort leitet <b>keinen</b> Nebensatz ein?', ['und', 'weil', 'dass', 'obwohl'], 0,
        '„und“ verbindet gleichrangige Sätze oder Wörter. Das Verb bleibt dabei an zweiter Stelle.'),
      mark('q09', 'Tippe das gebeugte Verb im Nebensatz an.', 'Mama freut sich, dass wir den Tisch gedeckt haben.', [8],
        'Im Nebensatz steht das gebeugte Verb „haben“ ganz am Ende.'),
      mc('q10', '„Ich lese ein Buch und meine Schwester malt.“ Ist hier ein Komma nötig?', ['Nein, es ist nicht nötig, darf aber vor „und“ stehen.', 'Ja, vor „und“ steht immer ein Komma.', 'Ja, nach „Buch“ muss ein Punkt stehen.', 'Nein, Kommas gibt es nur in Aufzählungen.'], 0,
        'Zwei Hauptsätze mit „und“: Das Komma ist freiwillig. Bei Haupt- und Nebensatz ist es Pflicht.')
    ]
  });

  D.lesson({
    slug: 'satzbau', n: 2, title: 'Wörtliche Rede richtig zeichensetzen', stage: 'neu6',
    klp: 'Sprache: Zeichensetzung bei wörtlicher Rede (vorangestellter, nachgestellter, eingeschobener Begleitsatz)',
    goal: 'Du setzt bei wörtlicher Rede alle Zeichen richtig – egal, wo der Begleitsatz steht.',
    explain: '<p>Die wörtliche Rede steht in <b>Anführungszeichen</b> „ … “. Der <b>Begleitsatz</b> sagt, wer spricht.</p>' +
      '<ol class="steps"><li>Begleitsatz vorn: <code>Mia sagt: „Ich komme mit.“</code></li><li>Begleitsatz hinten: <code>„Ich komme mit“, sagt Mia.</code> (Punkt entfällt!) – aber: <code>„Kommst du?“, fragt Mia.</code></li><li>Begleitsatz eingeschoben: <code>„Ich komme“, sagt Mia, „aber später.“</code></li></ol>',
    example: '<p class="ex">Der Trainer ruft<mark>:</mark> <mark>„</mark>Alle zum Mittelkreis!<mark>“</mark><br><mark>„</mark>Wo ist mein Schal?<mark>“,</mark> fragt Ben.</p>',
    rule: 'Vorn: Doppelpunkt. Hinten: „…“, sagt … (Punkt fällt weg, ! und ? bleiben). Eingeschoben: Kommas um den Begleitsatz.',
    A: [
      mc('q01', 'Welcher Satz ist richtig?', ['Mia sagt: „Ich komme mit.“', 'Mia sagt „Ich komme mit.“', 'Mia sagt: „ich komme mit.“', 'Mia sagt, „Ich komme mit“.'], 0,
        'Begleitsatz vorn → Doppelpunkt, wörtliche Rede beginnt groß.'),
      mc('q02', 'Welcher Satz ist richtig?', ['„Ich komme mit“, sagt Mia.', '„Ich komme mit.“, sagt Mia.', '„Ich komme mit“ sagt Mia.', '„Ich komme mit“, Sagt Mia.'], 0,
        'Begleitsatz hinten → Punkt der Rede fällt weg, Komma nach dem Anführungszeichen.'),
      mc('q03', 'Welcher Satz ist richtig?', ['„Kommst du mit?“, fragt Mia.', '„Kommst du mit“, fragt Mia?', '„Kommst du mit?“ fragt Mia.', '„Kommst du mit.“, fragt Mia.'], 0,
        'Fragezeichen und Ausrufezeichen bleiben in der Rede. Danach folgt trotzdem das Komma.'),
      mat('q04', 'Benenne die Teile von: Mia sagt: „Ich komme mit.“', [['Mia sagt', 'Begleitsatz'], ['Ich komme mit.', 'wörtliche Rede'], ['„ … “', 'Anführungszeichen'], [':', 'Doppelpunkt']],
        'Begleitsatz + Doppelpunkt kündigen die wörtliche Rede an.'),
      mark('q05', 'Nach welchem Wort fehlt der Doppelpunkt?', 'Der Trainer ruft „Alle zum Mittelkreis!“', [2],
        'Steht der Begleitsatz vorn, folgt ein Doppelpunkt: Der Trainer ruft<b>:</b> „…“')
    ],
    B: [
      mc('q06', 'Welcher Satz ist richtig?', ['„Ich komme“, sagt Mia, „aber erst später.“', '„Ich komme“, sagt Mia „aber erst später.“', '„Ich komme,“ sagt Mia, „Aber erst später.“', '„Ich komme.“ sagt Mia. „aber erst später.“'], 0,
        'Eingeschobener Begleitsatz: Kommas davor und danach; die Rede geht klein weiter.'),
      mc('q07', 'Was passiert mit dem Punkt der wörtlichen Rede, wenn der Begleitsatz folgt?', ['Er fällt weg; nach dem Anführungszeichen steht ein Komma.', 'Er bleibt, und dazu kommt ein Komma.', 'Er wird zum Doppelpunkt.', 'Er wandert ans Satzende des Begleitsatzes und bleibt doppelt.'], 0,
        '„Ich komme mit“, sagt Mia. – kein Punkt in der Rede.'),
      ord('q08', 'Bilde den Satz mit nachgestelltem Begleitsatz.', ['„Wo', 'ist', 'mein', 'Schal?“,', 'fragt', 'Ben.'],
        'Erst die Rede mit Fragezeichen, dann Komma und Begleitsatz.'),
      mc('q09', 'Welches Redebegleitverb passt zu einer <b>leisen</b> Aussage?', ['flüstern', 'brüllen', 'rufen', 'schreien'], 0,
        'Treffende Redebegleitverben (flüstern, murmeln, rufen) machen Texte lebendiger.'),
      inp('q10', 'Setze alle Satzzeichen: <i>Lena ruft Pass auf</i><br><small>Anführungszeichen: „ unten, “ oben. Du darfst auch " verwenden.</small>', ['Lena ruft: „Pass auf!“', 'Lena ruft: "Pass auf!"', 'Lena ruft: “Pass auf!”', 'Lena ruft: »Pass auf!«', 'Lena ruft: „Pass auf!"'],
        'Richtig: Lena ruft<b>:</b> <b>„</b>Pass auf<b>!“</b> – Doppelpunkt, Anführungszeichen, Ausrufezeichen.', 'Begleitsatz vorn → welches Zeichen folgt?', 'strict')
    ]
  });

  /* ---------------- 11 RECHTSCHREIBUNG ---------------- */
  D.lesson({
    slug: 'rechtschreibung', n: 1, title: 'Groß- und Kleinschreibung', stage: 'neu6',
    klp: 'Sprache: Rechtschreibstrategien; Großschreibung von Nominalisierungen',
    goal: 'Du erkennst Nomen und Nominalisierungen an Signalwörtern und schreibst sie groß.',
    explain: '<p>Groß schreibst du: <b>Satzanfänge</b>, <b>Nomen</b>, die höfliche Anrede <b>Sie/Ihnen</b> und <b>Nominalisierungen</b>.</p>' +
      '<p>Verben und Adjektive werden zu Nomen, wenn ein <b>Signalwort</b> davorsteht:</p><ul><li>Artikel: <i>das <b>L</b>esen</i></li><li>Präposition + Artikel: <i>beim <b>S</b>pielen, zum <b>M</b>alen</i></li><li>Mengenwörter: <i>etwas <b>G</b>utes, nichts <b>N</b>eues, viel <b>S</b>chönes, alles <b>L</b>iebe</i></li></ul>',
    example: '<p class="ex"><mark>Beim</mark> <b>S</b>chwimmen hat Lars <mark>etwas</mark> <b>N</b>eues gelernt.</p><p>Aber: das <b>s</b>chöne Lied – hier ist „schöne“ ein Adjektiv vor dem Nomen „Lied“.</p>',
    rule: 'Signalwörter: Artikel, beim/zum, etwas/nichts/viel/alles → großschreiben.',
    A: [
      mark('q01', 'Tippe alle Wörter an, die man <b>großschreiben</b> muss.', 'beim schwimmen hat lars etwas neues gelernt.', [0, 1, 3, 5],
        'Beim (Satzanfang), Schwimmen (nach „beim“), Lars (Name), Neues (nach „etwas“).', 'Achte auf Satzanfang, Namen und Signalwörter.'),
      inp('q02', 'Schreibe richtig: <i>das lesen macht mir spaß.</i>', ['Das Lesen macht mir Spaß.'],
        '<b>D</b>as (Satzanfang), <b>L</b>esen (nach Artikel), <b>S</b>paß (Nomen).', null, 'strict'),
      mc('q03', 'Warum schreibt man „etwas <b>G</b>utes“ groß?', ['Nach „etwas“ wird das Adjektiv zum Nomen.', 'Weil „gut“ immer groß ist.', 'Weil es am Satzende steht.', 'Weil es ein Verb ist.'], 0,
        'Mengenwörter wie etwas, nichts, viel, alles sind Signale für Großschreibung.'),
      mc('q04', 'Welcher Satz ist richtig geschrieben?', ['Beim Laufen höre ich Musik.', 'Beim laufen höre ich Musik.', 'beim Laufen höre ich musik.', 'Beim Laufen Höre ich Musik.'], 0,
        '„beim“ ist ein Signalwort → Laufen groß. „höre“ bleibt ein Verb → klein.'),
      inp('q05', 'Ergänze das Wort richtig: „Wir wünschen dir alles ___ (gut).“', ['Gute'],
        'alles + Adjektiv → Nomen: alles <b>Gute</b>.', null, 'strict')
    ],
    B: [
      mark('q06', 'Tippe alle Wörter an, die man <b>großschreiben</b> muss.', 'zum malen brauchen wir viel rotes papier.', [0, 1, 6],
        'Zum (Satzanfang), Malen (nach „zum“), Papier (Nomen). „rotes“ beschreibt das Nomen Papier und bleibt klein.'),
      mc('q07', 'Welches Wort ist ein Signal für Großschreibung?', ['beim (beim Spielen)', 'sehr', 'schnell', 'und'], 0,
        'beim = bei + dem: Präposition + Artikel → Signalwort.'),
      inp('q08', 'Ein Brief an Frau Ott. Schreibe richtig: <i>ich wünsche ihnen viel glück</i>', ['Ich wünsche Ihnen viel Glück.', 'Ich wünsche Ihnen viel Glück!', 'Ich wünsche Ihnen viel Glück'],
        'Die höfliche Anrede <b>Ihnen</b> schreibt man groß. Glück ist ein Nomen.', 'Wie sprichst du Frau Ott höflich an?', 'strict'),
      mc('q09', 'Was ist richtig?', ['Ich habe nichts Neues erfahren.', 'Ich habe nichts neues erfahren.', 'Ich habe Nichts Neues erfahren.', 'Ich habe nichts Neues Erfahren.'], 0,
        'nichts = Signalwort → Neues groß. „nichts“ selbst bleibt klein.'),
      mc('q10', 'Warum schreibt man „schöne“ in „das schöne Lied“ klein?', ['Es ist ein Adjektiv vor dem Nomen „Lied“.', 'Weil „das“ davorsteht.', 'Weil Lieder klein geschrieben werden.', 'Weil es ein Verb ist.'], 0,
        'Der Artikel gehört hier zu „Lied“. „schöne“ beschreibt nur das Nomen.')
    ]
  });

  D.lesson({
    slug: 'rechtschreibung', n: 2, title: 's-Laute und Rechtschreibstrategien', stage: 'neu6',
    klp: 'Sprache: Rechtschreibstrategien (Verlängern, Ableiten) anwenden; s-Laute; das/dass',
    goal: 'Du entscheidest zwischen s, ss und ß und nutzt Verlängern und Ableiten.',
    explain: '<ul><li><b>ss</b> nach <b>kurzem</b> Vokal: <i>Fluss, Schloss, isst</i></li><li><b>ß</b> nach <b>langem</b> Vokal oder Doppellaut (au, ei, eu): <i>Fuß, Spaß, heißen</i></li><li><b>s</b>, wenn man beim Verlängern ein weiches s hört: <i>Glas → Gläser</i></li></ul>' +
      '<p><b>Strategien:</b> <b>Verlängern</b> (Hun? → Hunde → d), <b>Ableiten</b> (Bäume ← Baum → äu), <b>Zerlegen</b> (Fahr-rad).</p>' +
      '<p><b>dass</b> (Konjunktion) vs. <b>das</b> (Artikel/Pronomen): Kannst du „dieses“ oder „welches“ einsetzen, schreibst du <b>das</b>.</p>',
    example: '<p class="ex">Fu<mark>ß</mark> (langes u) · Flu<mark>ss</mark> (kurzes u) · Gla<mark>s</mark> (Gläser)<br>Ich hoffe, <mark>dass</mark> du kommst. · Das Buch, <mark>das</mark> (welches) dort liegt …</p>',
    rule: 'Kurz → ss. Lang → ß. Verlängern und ableiten hilft. das = dieses/welches.',
    A: [
      mc('q01', 'Nach einem <b>kurzen</b> Vokal schreibt man meist …', ['ss', 'ß', 's', 'z'], 0,
        'Kurzer Vokal → ss: Fluss, Kuss, Schloss.'),
      inp('q02', 'Schreibe den fehlenden Buchstaben: „Wir hatten viel Spa_.“', ['ß'],
        'Das a in Spaß ist lang → <b>ß</b>.', 'Sprich das Wort langsam: Ist das a lang oder kurz?', 'strict'),
      mat('q03', 'Wie wird das Wort richtig geschrieben?', [['Flu_ (kurzes u)', 'Fluss'], ['Fu_ (langes u)', 'Fuß'], ['Gla_ (Gläser)', 'Glas'], ['Schlo_ (kurzes o)', 'Schloss']],
        'Vokallänge und Verlängern entscheiden über s, ss oder ß.'),
      mc('q04', 'Wie findest du heraus, ob „Hun_“ mit d oder t endet?', ['Verlängern: die Hunde', 'Ableiten: hundig', 'Raten', 'Das Wort rückwärts lesen'], 0,
        'Beim Verlängern hört man den Laut deutlich: Hun<b>d</b>e.'),
      mc('q05', 'Ergänze: „Ich hoffe, ___ du kommst.“', ['dass', 'das'], 0,
        '„dieses“ passt nicht → Konjunktion <b>dass</b>.')
    ],
    B: [
      mc('q06', 'Welches Wort ist nach der Rechtschreibung in Deutschland richtig?', ['Straße', 'Strasse', 'Strase', 'Straaße'], 0,
        'Langes a → ß: Straße.'),
      inp('q07', 'Schreibe das Verb vollständig: „Er i_t gern Nudeln.“ (essen)', ['isst'],
        'essen → er <b>isst</b>: kurzes i → ss, dazu die Endung -t.', null, 'strict'),
      mc('q08', 'Warum schreibt man <b>Bäume</b> mit „äu“?', ['Es kommt von „Baum“ (Ableiten).', 'Weil es ein Nomen ist.', 'Weil man „eu“ hört.', 'Weil es ein Mehrzahlwort ist.'], 0,
        'Ableiten: Bäume ← Baum. Darum äu, nicht eu.'),
      mc('q09', 'Ergänze: „Das Buch, ___ auf dem Tisch liegt, gehört mir.“', ['das', 'dass'], 0,
        '„welches auf dem Tisch liegt“ passt → <b>das</b>.'),
      mark('q10', 'Tippe die zwei falsch geschriebenen Wörter an.', 'Der Bus fährt über die grose Brücke und hällt am Rathaus.', [5, 8],
        'Richtig: <b>große</b> (langes o → ß) und <b>hält</b> (von halten, nur ein l).')
    ]
  });

  /* ---------------- 12 KOMMUNIKATION UND MEDIEN ---------------- */
  D.lesson({
    slug: 'medien', n: 1, title: 'Nachrichten: Information oder Meinung?', stage: 'neu6',
    klp: 'Medien/Texte: Informationen aus Medien entnehmen; informierende und meinungsbildende Texte unterscheiden',
    goal: 'Du verstehst den Aufbau einer Nachricht und unterscheidest Information, Meinung und Werbung.',
    explain: '<p>Eine <b>Nachricht</b> informiert sachlich. Sie ist wie eine umgedrehte Pyramide gebaut: <b>Das Wichtigste zuerst</b> (Was? Wer? Wann? Wo?), danach Einzelheiten und Hintergründe.</p>' +
      '<p>Ein <b>Kommentar</b> enthält die Meinung der Autorin oder des Autors. <b>Werbung</b> will dich zum Kaufen bringen und muss gekennzeichnet sein („Anzeige“, „Werbung“).</p>',
    example: '<p class="ex"><b>Schlagzeile:</b> Stadtbibliothek öffnet nach Umbau<br><mark>Am Montag</mark> öffnet <mark>die Stadtbibliothek</mark> <mark>in der Marktstraße</mark> wieder. Sie bietet nun eine Lese-Ecke für Kinder.</p>',
    rule: 'Nachricht = Wichtigstes zuerst, sachlich. Kommentar = Meinung. Werbung = Kaufen.',
    A: [
      mc('q01', 'Was steht in einer Nachricht ganz am Anfang?', ['das Wichtigste: Was ist passiert?', 'die Meinung der Journalistin', 'ein Witz', 'die Telefonnummer der Redaktion'], 0,
        'Wer nur den Anfang liest, soll schon das Wichtigste wissen.'),
      mat('q02', 'Ordne die Absicht zu.', [['Nachricht', 'informieren'], ['Kommentar', 'eine Meinung äußern'], ['Werbung', 'zum Kauf bewegen'], ['Anleitung', 'erklären, wie etwas geht']],
        'Wer die Absicht eines Textes kennt, kann ihn besser einschätzen.'),
      mc('q03', 'Welcher Satz ist eine <b>Meinung</b>?', ['Die neue Sporthalle ist viel zu teuer.', 'Die neue Sporthalle kostet zwei Millionen Euro.', 'Die Halle wurde im Mai eröffnet.', 'In der Halle gibt es drei Spielfelder.'], 0,
        '„viel zu teuer“ ist eine Bewertung. Die anderen Sätze kann man überprüfen.'),
      mc('q04', 'Wie heißt die große Überschrift einer Zeitungsnachricht?', ['Schlagzeile', 'Fußnote', 'Impressum', 'Kopfzeile'], 0,
        'Die <b>Schlagzeile</b> soll Aufmerksamkeit wecken und das Thema nennen.'),
      mc('q05', 'Woran erkennst du Werbung in einem Beitrag oft?', ['an Hinweisen wie „Anzeige“ oder „Werbung“', 'an einem Datum', 'an der Schriftfarbe Schwarz', 'an Fragen'], 0,
        'Werbung muss gekennzeichnet sein. Achte auf solche Hinweise.')
    ],
    B: [
      mc('q06', '„Am Samstag eröffnete in Lindenau eine neue Bibliothek.“ Was beantwortet die Frage <b>Wann?</b>', ['Am Samstag', 'in Lindenau', 'eine neue Bibliothek', 'eröffnete'], 0,
        'Zeitangaben beantworten „Wann?“.'),
      mc('q07', '„Ich finde, der Ausflug war ein großer Erfolg.“ Woran erkennst du, dass das eine Meinung ist?', ['an „Ich finde“', 'an „Ausflug“', 'an „war“', 'am Punkt'], 0,
        'Formulierungen wie „ich finde“, „meiner Meinung nach“ zeigen eine Meinung.'),
      mc('q08', 'Welche Schlagzeile informiert sachlich?', ['Stadtbibliothek öffnet am Montag nach Umbau', 'WAHNSINN! Diese Bibliothek haut dich um!!!', 'Du wirst nicht glauben, was hier passiert …', 'Die beste Bibliothek aller Zeiten'], 0,
        'Sachliche Schlagzeilen nennen Fakten ohne Übertreibung.'),
      inp('q09', 'Wie heißt ein Zeitungstext, in dem eine Journalistin ihre Meinung schreibt? (beginnt mit K)', ['Kommentar', 'der Kommentar'],
        'Im <b>Kommentar</b> darf die Autorin bewerten.'),
      ord('q10', 'Bringe die Teile einer Nachricht in die richtige Reihenfolge.', ['Das Wichtigste: Was ist passiert?', 'Einzelheiten: Wie und warum?', 'Hintergründe und Zusatzinformationen'],
        'Umgedrehte Pyramide: vom Wichtigsten zum Unwichtigeren.')
    ]
  });

  D.lesson({
    slug: 'medien', n: 2, title: 'Quellen prüfen und Informationen vergleichen', stage: 'neu6',
    klp: 'Medien: Verlässlichkeit von Quellen einschätzen; Suchstrategien; Regeln digitaler Kommunikation',
    goal: 'Du prüfst Quellen, vergleichst Informationen und verhältst dich online fair.',
    explain: '<p><b>Quellen-Check</b> mit vier Fragen:</p><ul><li><b>Wer?</b> Wer steckt dahinter? (Impressum)</li><li><b>Wann?</b> Ist die Information aktuell?</li><li><b>Warum?</b> Will die Seite informieren oder verkaufen?</li><li><b>Woher?</b> Werden Belege genannt? Stimmt es mit einer zweiten Quelle überein?</li></ul>' +
      '<p>Online kann vieles <b>öffentlich</b> werden. Teile keine Adresse oder Telefonnummer, frage vor dem Posten von Fotos, bleib freundlich.</p>',
    example: '<p class="ex">Seite A: „Igel schlafen bis zu sechs Monate.“ (Naturschutzverband, Impressum, Datum)<br>Seite B: „Igel schlafen nie!!!“ (kein Impressum, Werbung für Igelfutter)<br>→ Seite A ist verlässlicher; mit einem Lexikon vergleichen.</p>',
    rule: 'Wer? Wann? Warum? Woher? – und immer mit einer zweiten Quelle vergleichen.',
    A: [
      mc('q01', 'Welche Quelle ist für ein Referat über Igel am verlässlichsten?', ['die Seite eines Naturschutzverbands mit Impressum und Datum', 'ein anonymer Kommentar', 'ein Werbevideo für Igelfutter', 'ein Kettenbrief im Chat'], 0,
        'Verlässliche Quellen nennen, wer dahintersteht, und sind aktuell.'),
      mc('q02', 'Wo findest du auf einer Webseite, wer sie verantwortet?', ['im Impressum', 'in der Werbung', 'in der Suchleiste', 'im Bildtitel'], 0,
        'Das <b>Impressum</b> nennt die Verantwortlichen.'),
      mc('q03', 'Zwei Seiten nennen unterschiedliche Zahlen. Was tust du?', ['eine weitere verlässliche Quelle prüfen und das Datum vergleichen', 'die höhere Zahl nehmen', 'die erste Seite nehmen', 'beide Zahlen weglassen und raten'], 0,
        'Vergleichen ist der beste Schutz vor Fehlern.'),
      mat('q04', 'Was prüfst du mit dieser Frage?', [['Wer?', 'Ist der Absender fachkundig?'], ['Wann?', 'Ist die Information aktuell?'], ['Warum?', 'Will die Seite etwas verkaufen?'], ['Woher?', 'Werden Belege genannt?']],
        'Die vier Fragen helfen, Quellen schnell einzuschätzen.'),
      mc('q05', 'Was solltest du im Klassenchat <b>nicht</b> teilen?', ['deine Adresse und Telefonnummer', 'die Hausaufgabe für morgen', 'einen Glückwunsch', 'eine Frage zum Ausflug'], 0,
        'Private Daten gehören nicht in Gruppen – man weiß nie, wer sie weiterleitet.')
    ],
    B: [
      mc('q06', 'Was bedeutet „Anzeige“ über einem Suchergebnis?', ['Jemand hat dafür bezahlt, dass es oben steht.', 'Es ist das beste Ergebnis.', 'Die Seite wurde geprüft.', 'Es ist eine Nachricht der Polizei.'], 0,
        'Anzeigen sind Werbung. Sie stehen oben, weil dafür bezahlt wurde.'),
      mc('q07', 'Welche Suchanfrage passt am besten zum Thema „Wie lange schlafen Igel im Winter?“', ['Igel Winterschlaf Dauer', 'Tiere', 'Ich will was über Tiere wissen bitte', 'Igel kaufen'], 0,
        'Gute Suchanfragen bestehen aus wenigen, genauen Schlüsselwörtern.'),
      mc('q08', 'Im Chat: „Morgen fällt die Schule aus!!! Weiterleiten!!!“ Was tust du?', ['auf einer offiziellen Seite, z. B. der Schulhomepage, nachprüfen, bevor ich etwas weiterleite', 'sofort an alle weiterleiten', 'morgen einfach zu Hause bleiben', 'die Nachricht noch dramatischer machen'], 0,
        'Kettennachrichten sind oft falsch. Erst prüfen, dann handeln.'),
      mc('q09', 'Warum solltest du gut überlegen, was du online postest?', ['Beiträge können öffentlich werden und lange gespeichert bleiben.', 'Weil Posten Geld kostet.', 'Weil nur Erwachsene posten dürfen.', 'Weil Beiträge nach einer Stunde verschwinden.'], 0,
        'Auch „private“ Nachrichten können weitergeleitet oder gespeichert werden.'),
      mat('q10', 'Ordne die passende Reaktion zu.', [['Jemand wird im Chat beleidigt.', 'nicht mitmachen und Hilfe bei Erwachsenen holen'], ['Ein Fremder fragt nach deiner Adresse.', 'nicht antworten und Bescheid sagen'], ['Du willst ein Foto von Freunden posten.', 'vorher um Erlaubnis fragen'], ['Du bist dir bei einer Info unsicher.', 'mit einer zweiten Quelle vergleichen']],
        'Faire Regeln schützen dich und andere.')
    ]
  });
})(window.DK6Data);
