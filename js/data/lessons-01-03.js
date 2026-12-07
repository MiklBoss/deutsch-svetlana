/* Module 01–03: Lesen · Erzählen · Märchen, Fabeln, Sagen */
(function (D) {
  'use strict';
  var mc = D.mc, inp = D.inp, ord = D.ord, mat = D.mat, mark = D.mark;

  D.module({ n: 1, slug: 'lesen', title: 'Lesen', sub: 'Lesestrategien, Sachtexte, Hauptaussagen', field: 'Texte · Medien' });
  D.module({ n: 2, slug: 'erzaehlen', title: 'Erzählen', sub: 'Figuren, Handlung, Perspektive', field: 'Texte' });
  D.module({ n: 3, slug: 'maerchen', title: 'Märchen, Fabeln, Sagen', sub: 'Merkmale erkennen und nutzen', field: 'Texte' });

  /* ---------------- 01 LESEN ---------------- */
  D.lesson({
    slug: 'lesen', n: 1, title: 'Mit Strategie lesen', stage: 'basis5',
    klp: 'Texte/Medien: Lesestrategien zur Texterschließung anwenden',
    goal: 'Du kannst einen Text in fünf Schritten erschließen und unbekannte Wörter klären.',
    explain: '<p>Gute Leserinnen und Leser gehen <b>planvoll</b> vor. Die <b>Fünf-Schritt-Lesemethode</b> hilft dir:</p>' +
      '<ol class="steps"><li><b>Überfliegen:</b> Überschrift, Bilder, fett gedruckte Wörter ansehen.</li>' +
      '<li><b>Fragen stellen:</b> Was will ich wissen? (W-Fragen)</li>' +
      '<li><b>Gründlich lesen:</b> Unbekannte Wörter aus dem Zusammenhang erschließen oder nachschlagen.</li>' +
      '<li><b>Schlüsselwörter markieren:</b> nur die wichtigsten Wörter, nicht ganze Sätze.</li>' +
      '<li><b>Zusammenfassen:</b> In eigenen Worten sagen, worum es geht.</li></ol>',
    example: '<p class="ex">„Im Herbst fressen sich Igel ein dickes <mark>Fettpolster</mark> an. Davon leben sie während des <mark>Winterschlafs</mark>.“</p>' +
      '<p>Frage: <i>Wie überleben Igel den Winter?</i> → Schlüsselwörter: <mark>Fettpolster</mark>, <mark>Winterschlaf</mark>.<br>Zusammenfassung: <i>Igel leben im Winterschlaf von ihrem Fett.</i></p>',
    rule: 'Überfliegen – Fragen – gründlich lesen – markieren – zusammenfassen.',
    A: [
      mc('q01', 'Was machst du beim ersten Schritt, dem <b>Überfliegen</b>?', ['Ich sehe mir Überschrift, Bilder und hervorgehobene Wörter an.', 'Ich schreibe den Text ab.', 'Ich lerne den Text auswendig.', 'Ich lese nur den letzten Satz.'], 0,
        'Beim Überfliegen verschaffst du dir in kurzer Zeit einen Überblick: Worum geht es ungefähr?', 'Der Schritt heißt „Überfliegen“ – das geht schnell.'),
      ord('q02', 'Bringe die fünf Leseschritte in die richtige Reihenfolge.', ['Überfliegen', 'Fragen stellen', 'gründlich lesen', 'markieren', 'zusammenfassen'],
        'Erst Überblick, dann Fragen, dann genaues Lesen. Markieren und Zusammenfassen kommen zum Schluss.', 'Zusammenfassen kannst du erst, wenn du alles gelesen hast.'),
      mc('q03', 'Welche Frage passt am besten zur Überschrift <i>„Warum Zugvögel im Herbst nach Süden fliegen“</i>?', ['Warum fliegen Zugvögel im Herbst nach Süden?', 'Welche Farbe haben Zugvögel?', 'Wie heißt die Autorin?', 'Wo kann man Vögel kaufen?'], 0,
        'Aus der Überschrift kannst du eine W-Frage machen. Der Text beantwortet sie wahrscheinlich.', 'Die Überschrift enthält schon das Wort „Warum“.'),
      inp('q04', '„Die Forscherinnen reisten drei Wochen durch das Gebirge. Sie hatten Zelte, Karten und genug <b>Proviant</b> dabei.“<br>Was bedeutet <b>Proviant</b>? Schreibe ein passendes Wort.', ['Essen', 'Lebensmittel', 'Verpflegung', 'Nahrung', 'Essen und Trinken', 'Nahrungsmittel', 'Vorräte', 'Essensvorräte'],
        '<b>Proviant</b> sind Lebensmittel für unterwegs. Der Zusammenhang hilft: Für eine lange Reise braucht man Essen.', 'Was braucht man auf einer langen Reise, um nicht zu hungern?'),
      mc('q05', '„Viele Kinder lesen abends im Bett. Forscher haben herausgefunden, dass regelmäßiges Lesen den Wortschatz vergrößert. Wer viel liest, versteht Texte schneller.“<br>Welcher Satz fasst den Absatz am besten zusammen?', ['Regelmäßiges Lesen vergrößert den Wortschatz und hilft beim Verstehen.', 'Kinder lesen abends im Bett.', 'Forscher lesen viele Bücher.', 'Abends sollte man nicht lesen.'], 0,
        'Eine Zusammenfassung nennt das Wichtigste des ganzen Absatzes, nicht nur ein Detail.', 'Welcher Satz passt zu allen drei Sätzen?')
    ],
    B: [
      mc('q06', 'In welchem Schritt klärst du unbekannte Wörter?', ['Überfliegen', 'Gründlich lesen', 'Zusammenfassen', 'Fragen stellen'], 1,
        'Beim gründlichen Lesen gehst du Satz für Satz vor und klärst Wörter aus dem Zusammenhang oder mit dem Wörterbuch.'),
      mat('q07', 'Ordne jedem Schritt zu, wobei er dir hilft.', [['Überschrift lesen', 'Ich weiß, worum es ungefähr geht.'], ['W-Fragen stellen', 'Ich lese mit einem Ziel.'], ['Schlüsselwörter markieren', 'Ich finde Wichtiges schnell wieder.'], ['Zusammenfassen', 'Ich prüfe, ob ich alles verstanden habe.']],
        'Jeder Schritt hat eine eigene Aufgabe. Zusammen machen sie aus Lesen ein Verstehen.'),
      inp('q08', '„Der Weg war so steil, dass wir kaum vorankamen. Oben angekommen, waren alle <b>erschöpft</b>.“<br>Was bedeutet <b>erschöpft</b>? Schreibe ein Wort oder eine kurze Wendung.', ['müde', 'sehr müde', 'kaputt', 'k.o.', 'ko', 'ohne Kraft', 'kraftlos', 'fertig', 'total müde', 'ausgepowert', 'erschöpft und müde'],
        '<b>Erschöpft</b> heißt: sehr müde, ohne Kraft. Der steile Weg erklärt, warum.', 'Wie fühlt man sich nach einem steilen Aufstieg?'),
      mc('q09', 'Frage: <i>Warum ist der Feldhamster geschützt?</i><br>Satz: „Der Feldhamster steht unter Naturschutz, weil es nur noch wenige Tiere gibt.“<br>Welche Wörter würdest du markieren?', ['nur noch wenige Tiere', 'steht unter', 'Der Feldhamster', 'weil es'], 0,
        'Markiere die Wörter, die deine Frage beantworten: Es gibt nur noch wenige Tiere.', 'Achte auf das Wort „weil“ – danach kommt der Grund.'),
      ord('q10', 'Bilde aus den Bausteinen eine Zusammenfassung.', ['Der', 'Text', 'informiert', 'über', 'den', 'Winterschlaf', 'der', 'Igel.'],
        'Eine Zusammenfassung beginnt oft mit: „Der Text informiert über …“.', 'Beginne mit „Der Text …“.')
    ]
  });

  D.lesson({
    slug: 'lesen', n: 2, title: 'Sachtexte: Hauptaussage und Belege', stage: 'neu6',
    klp: 'Texte: zentrale Aussagen von Sachtexten ermitteln und belegen',
    goal: 'Du findest die Hauptaussage eines Sachtextes und belegst sie mit einem Zitat.',
    explain: '<p>Ein <b>Sachtext</b> informiert über die Wirklichkeit (z. B. Lexikonartikel, Zeitungsbericht). Die <b>Hauptaussage</b> ist das Wichtigste des <i>ganzen</i> Textes – nicht ein einzelnes Detail.</p>' +
      '<p>Wenn du eine Aussage beweisen willst, nennst du einen <b>Beleg</b>: ein wörtliches Zitat in Anführungszeichen mit Zeilenangabe.</p>' +
      '<p class="formula">Im Text steht: „…“ (Z. 4).</p>',
    example: '<p class="ex">1 Bienen sind für die Natur sehr wichtig. 2 Beim Sammeln von Nektar tragen sie Blütenstaub von Blüte zu Blüte. 3 So bestäuben sie viele Obstbäume.</p>' +
      '<p>Hauptaussage: <i>Bienen sind wichtig, weil sie Pflanzen bestäuben.</i><br>Beleg: Im Text steht: „So bestäuben sie viele Obstbäume“ (Z. 3).</p>',
    rule: 'Hauptaussage = das Wichtigste des ganzen Textes. Beleg = „Zitat“ (Z. …).',
    A: [
      mc('q01', 'Welcher Text ist ein Sachtext?', ['ein Lexikonartikel über Vulkane', 'ein Märchen über einen Drachen', 'ein Gedicht über den Herbst', 'eine Fantasy-Geschichte'], 0,
        'Sachtexte informieren über Tatsachen. Märchen, Gedichte und Fantasy sind literarische Texte.'),
      mc('q02', '„Bienen sind für die Natur sehr wichtig. Beim Sammeln von Nektar tragen sie Blütenstaub von Blüte zu Blüte. So bestäuben sie viele Obstbäume, und es können Äpfel und Kirschen wachsen.“<br>Was ist die Hauptaussage?', ['Bienen sind wichtig, weil sie Pflanzen bestäuben.', 'Bienen sammeln Nektar.', 'Äpfel wachsen an Bäumen.', 'Bienen können stechen.'], 0,
        'Die Hauptaussage verbindet alle Sätze: Bienen sind wichtig – und der Text erklärt, warum.', 'Welche Aussage passt zum ganzen Text, nicht nur zu einem Satz?'),
      mc('q03', 'Welcher Satz aus dem Bienen-Text belegt die Aussage: <i>Ohne Bienen gäbe es weniger Obst</i>?', ['Bienen sind für die Natur sehr wichtig.', 'Beim Sammeln von Nektar tragen sie Blütenstaub von Blüte zu Blüte.', 'So bestäuben sie viele Obstbäume, und es können Äpfel und Kirschen wachsen.'], 2,
        'Nur der dritte Satz spricht von Obst (Äpfel, Kirschen). Ein Beleg muss genau zur Aussage passen.', 'Suche das Wort, das zu „Obst“ passt.'),
      mc('q04', 'Welches Zitat ist richtig geschrieben?', ['Im Text steht: „Bienen sind für die Natur sehr wichtig“ (Z. 1).', 'Im Text steht Bienen sind wichtig Zeile eins.', '„Im Text steht Bienen“ (Z. 1) sind wichtig.', 'Bienen sind für die Natur sehr wichtig, sagt der Text, Seite 1.'], 0,
        'Ein Zitat steht wörtlich in Anführungszeichen, danach folgt die Zeilenangabe in Klammern.'),
      mat('q05', 'Ordne jeder Textsorte ihre Hauptabsicht zu.', [['Lexikonartikel', 'informieren'], ['Werbeanzeige', 'zum Kaufen überreden'], ['Kochrezept', 'anleiten'], ['Leserbrief', 'eine Meinung äußern']],
        'Texte haben verschiedene Funktionen: informieren, appellieren, anleiten, argumentieren.')
    ],
    B: [
      mc('q06', 'Wo findest du in einem Sachtext oft schon die Hauptaussage?', ['in der Überschrift und im ersten Absatz', 'nur in den Bildunterschriften', 'im Impressum', 'im Inhaltsverzeichnis'], 0,
        'Sachtexte nennen das Thema meist am Anfang. Der Rest erklärt und belegt.'),
      mc('q07', '„Im Wattenmeer leben unzählige Tiere. Wattwürmer, Muscheln und Krebse findet man im Schlick. Zugvögel machen hier Rast und fressen sich satt. Deshalb ist das Wattenmeer ein wichtiger Lebensraum.“<br>Was ist die Hauptaussage?', ['Das Wattenmeer ist ein wichtiger Lebensraum für viele Tiere.', 'Im Schlick gibt es Würmer.', 'Zugvögel sind hungrig.', 'Das Wattenmeer ist gefährlich.'], 0,
        'Der letzte Satz mit „Deshalb“ fasst zusammen. Die anderen Sätze sind Beispiele.', 'Achte auf das Wort „Deshalb“.'),
      inp('q08', 'Welches Wort aus dem Watt-Text bezeichnet den weichen, nassen Boden? Schreibe es ab.', ['Schlick', 'im Schlick', 'der Schlick'],
        'Der weiche Boden im Watt heißt <b>Schlick</b>. Wörter genau abschreiben ist ein wichtiger Schritt beim Belegen.'),
      mc('q09', 'Welche Aussage ist eine <b>Meinung</b> und keine Sachinformation?', ['Das Wattenmeer ist der schönste Ort der Welt.', 'Das Wattenmeer liegt an der Nordsee.', 'Im Watt leben Muscheln.', 'Zweimal am Tag kommt die Flut.'], 0,
        '„Der schönste Ort“ ist eine Bewertung. Informationen kann man überprüfen, Meinungen nicht.'),
      mc('q10', 'Was bedeutet die Angabe <b>(Z. 3)</b> hinter einem Zitat?', ['Das Zitat steht in Zeile 3.', 'Das Zitat ist drei Wörter lang.', 'Es gibt drei Zitate.', 'Der Text hat drei Absätze.'], 0,
        'Z. steht für Zeile. So können andere die Stelle schnell finden.')
    ]
  });

  /* ---------------- 02 ERZÄHLEN ---------------- */
  var lea = '<p class="ex small">„Als Lea am Montagmorgen in die Schule kam, war ihr Fahrradschloss verschwunden. Ihr Freund Tim zuckte nur mit den Schultern. In der Pause suchte Lea überall. Endlich entdeckte sie das Schloss im Gebüsch hinter der Turnhalle.“</p>';
  D.lesson({
    slug: 'erzaehlen', n: 1, title: 'Figuren, Ort, Zeit und Handlung', stage: 'basis5',
    klp: 'Texte: Figuren, Handlung, Ort, Zeit und Konflikt in Erzählungen untersuchen',
    goal: 'Du erkennst die Bausteine einer Erzählung und beschreibst Figuren.',
    explain: '<p>Jede Erzählung hat <b>Bausteine</b>:</p><ul><li><b>Figuren</b>: Hauptfigur(en) und Nebenfiguren</li><li><b>Ort</b> und <b>Zeit</b></li><li>einen <b>Konflikt</b> (ein Problem)</li><li>eine <b>Handlung</b>: Einleitung → Hauptteil mit <b>Höhepunkt</b> → Schluss</li></ul>' +
      '<p>Figuren haben <b>äußere Merkmale</b> (Aussehen) und <b>innere Merkmale</b> (Gefühle, Eigenschaften wie mutig, ängstlich, hilfsbereit).</p>',
    example: lea + '<p>Hauptfigur: Lea · Nebenfigur: Tim · Ort: Schule · Zeit: Montagmorgen · Konflikt: Das Schloss ist weg.</p>',
    rule: 'Figuren · Ort · Zeit · Konflikt · Einleitung – Höhepunkt – Schluss.',
    A: [
      mat('q01', lea + 'Ordne zu.', [['Figuren', 'Lea und Tim'], ['Ort', 'die Schule'], ['Zeit', 'Montagmorgen'], ['Konflikt', 'Das Fahrradschloss ist verschwunden.']],
        'Ort und Zeit stehen oft schon im ersten Satz. Der Konflikt ist das Problem, das gelöst werden muss.'),
      mc('q02', 'Welches Wort beschreibt ein <b>inneres</b> Merkmal einer Figur?', ['mutig', 'rothaarig', 'groß', 'trägt eine Brille'], 0,
        'Innere Merkmale sieht man nicht direkt: Eigenschaften und Gefühle. Aussehen ist ein äußeres Merkmal.'),
      ord('q03', 'Bringe die Handlungsschritte der Lea-Geschichte in die richtige Reihenfolge.', ['Lea bemerkt, dass ihr Schloss fehlt.', 'Tim zuckt mit den Schultern.', 'Lea sucht in der Pause.', 'Lea findet das Schloss.'],
        'Eine Handlung folgt einer logischen Zeitfolge: Problem → Versuche → Lösung.'),
      mc('q04', 'Was ist der <b>Höhepunkt</b> einer Erzählung?', ['die spannendste Stelle, an der sich der Konflikt entscheidet', 'der erste Satz', 'die Überschrift', 'die Stelle, an der die Figuren vorgestellt werden'], 0,
        'Am Höhepunkt ist die Spannung am größten. Danach wird der Konflikt gelöst.'),
      inp('q05', lea + 'Wer ist die <b>Hauptfigur</b>? Schreibe den Namen.', ['Lea'],
        'Die Geschichte dreht sich um Lea und ihr Problem. Tim ist eine Nebenfigur.')
    ],
    B: [
      mc('q06', 'Woran erkennst du eine <b>Nebenfigur</b>?', ['Sie kommt vor, aber die Geschichte dreht sich nicht hauptsächlich um sie.', 'Sie wird nie mit Namen genannt.', 'Sie spricht immer am meisten.', 'Sie steht in der Überschrift.'], 0,
        'Nebenfiguren unterstützen oder behindern die Hauptfigur. Im Mittelpunkt stehen sie nicht.'),
      mc('q07', 'Welcher Satz zeigt ein <b>Gefühl</b> der Figur?', ['Jonas zitterten die Hände, und sein Herz klopfte laut.', 'Jonas trug eine blaue Jacke.', 'Jonas wohnte in der Lindenstraße.', 'Jonas war zwölf Jahre alt.'], 0,
        'Zitternde Hände und Herzklopfen zeigen Angst oder Aufregung. Gefühle machen Figuren lebendig.'),
      mc('q08', 'Welcher Satz ist ein guter <b>Einleitungssatz</b>?', ['An einem nebligen Freitagabend stand Mia allein an der Bushaltestelle am Stadtrand.', 'Und dann war alles wieder gut.', 'Das war der schönste Tag.', 'Danach gingen alle nach Hause.'], 0,
        'Eine Einleitung nennt Figur, Ort und Zeit und macht neugierig.'),
      inp('q09', '„Nach dem Training wartete Emre vor der Halle auf seinen Vater. Es wurde dunkel, doch das Auto kam nicht.“<br>Wo spielt der Abschnitt? Schreibe den Ort.', ['vor der Halle', 'Halle', 'an der Halle', 'vor der Sporthalle', 'die Halle'],
        'Ortsangaben erkennst du an Wörtern wie „vor“, „in“, „an“ + Ort: <b>vor der Halle</b>.'),
      mc('q10', 'Was ist in Emres Abschnitt der <b>Konflikt</b>?', ['Der Vater kommt nicht, und es wird dunkel.', 'Emre war beim Training.', 'Die Halle ist groß.', 'Emre hat ein Auto.'], 0,
        'Der Konflikt ist das Problem der Figur. Hier: Emre wartet, aber niemand kommt.')
    ]
  });

  D.lesson({
    slug: 'erzaehlen', n: 2, title: 'Erzählperspektive und Spannung', stage: 'neu6',
    klp: 'Texte: Erzählinstanz unterscheiden; Spannung und Vorausdeutungen gestalten',
    goal: 'Du unterscheidest Ich- und Er-/Sie-Erzähler und nutzt Mittel für Spannung.',
    explain: '<p><b>Ich-Erzähler:</b> Eine Figur erzählt selbst („Ich hörte Schritte.“). Sie kennt nur ihre eigenen Gedanken.<br><b>Er-/Sie-Erzähler:</b> Jemand erzählt über die Figuren („Sie hörte Schritte.“).</p>' +
      '<p><b>Spannung</b> entsteht durch:</p><ul><li><b>Vorausdeutung</b>: „Noch ahnte sie nicht, dass …“</li><li><b>Gefühle</b> und Körpersignale</li><li><b>treffende Verben</b> (schleichen statt gehen)</li><li><b>Verzögerung</b> und kurze Sätze am Höhepunkt</li><li><b>wörtliche Rede</b></li></ul>',
    example: '<p class="ex">Langweilig: <i>Dann ging sie zur Tür und machte sie auf.</i><br>Spannend: <i>Mit klopfendem Herzen <mark>schlich</mark> sie zur Tür. <mark>Langsam, ganz langsam</mark> drückte sie die Klinke herunter.</i></p>',
    rule: 'Ich-Erzähler: „ich“. Er-/Sie-Erzähler: Name, „er“, „sie“. Spannung: Vorausdeutung, Gefühle, starke Verben, Verzögerung.',
    A: [
      mc('q01', '„Ich hielt den Atem an. Hinter der Tür hörte ich Schritte.“<br>Wer erzählt?', ['ein Ich-Erzähler', 'ein Er-/Sie-Erzähler', 'niemand', 'ein Sachtext'], 0,
        'Das Wort „ich“ zeigt: Die Figur erzählt selbst.'),
      mc('q02', '„Noch ahnte Paul nicht, dass dieser Ausflug ganz anders enden würde.“<br>Welches Spannungsmittel ist das?', ['Vorausdeutung', 'wörtliche Rede', 'Reim', 'Vergleich'], 0,
        'Eine Vorausdeutung kündigt etwas an, ohne es zu verraten. So will man weiterlesen.'),
      mat('q03', 'Ordne das Spannungsmittel dem Beispiel zu.', [['Gefühl zeigen', 'Mein Herz raste.'], ['wörtliche Rede', '„Wer ist da?“, flüsterte Ella.'], ['treffendes Verb', 'Der Hund schlich um das Haus.'], ['Verzögerung', 'Langsam, ganz langsam drückte sie die Klinke herunter.']],
        'Jedes Mittel wirkt anders: Gefühle machen nah, Verzögerung hält Spannung hoch.'),
      inp('q04', 'Schreibe den Satz aus der Ich-Perspektive: „Sie öffnete vorsichtig das Fenster.“', ['Ich öffnete vorsichtig das Fenster.', 'Vorsichtig öffnete ich das Fenster.'],
        'Aus „sie öffnete“ wird „ich öffnete“. Die Verbform bleibt im Präteritum gleich.', 'Ersetze nur „Sie“ durch „Ich“.'),
      mc('q05', 'Welcher Satz erzeugt mehr Spannung?', ['Plötzlich knackte es im Gebüsch.', 'Dann war da ein Geräusch.', 'Irgendwas passierte.', 'Danach war es laut.'], 0,
        '„Plötzlich“ und ein genaues Verb („knackte“) machen das Ereignis überraschend und anschaulich.')
    ],
    B: [
      mc('q06', 'Was weiß ein Ich-Erzähler normalerweise <b>nicht</b>?', ['was andere Figuren heimlich denken', 'was er selbst fühlt', 'was er sieht', 'was er hört'], 0,
        'Ein Ich-Erzähler kann nicht in andere Köpfe schauen – er kann nur vermuten.'),
      mark('q07', 'Tippe das Wort an, das ein <b>plötzliches</b> Ereignis ankündigt.', 'Wir saßen gemütlich am Lagerfeuer, als plötzlich die Taschenlampe ausging.', [6],
        '„plötzlich“ unterbricht die gemütliche Stimmung – das erzeugt Spannung.'),
      inp('q08', 'Ersetze „ging“ durch ein treffendes Verb, das zeigt, dass Nora leise und vorsichtig war:<br>„Nora ___ durch den dunklen Flur.“', ['schlich', 'tappte', 'huschte', 'tastete sich', 'pirschte', 'stahl sich', 'schlich sich'],
        'Verben wie <b>schlich</b> oder <b>tastete sich</b> zeigen genau, wie sich Nora bewegt.', 'Wie bewegt man sich, wenn man nicht gehört werden will?'),
      mc('q09', 'Woran erkennst du einen Er-/Sie-Erzähler?', ['Die Figuren werden mit Namen oder „er“/„sie“ genannt.', 'Der Erzähler sagt „ich“.', 'Es gibt keine Figuren.', 'Der Text reimt sich.'], 0,
        'Beim Er-/Sie-Erzähler erzählt jemand über die Figuren von außen.'),
      ord('q10', 'Bilde eine Vorausdeutung.', ['Das', 'sollte', 'sich', 'bald', 'als', 'großer', 'Fehler', 'herausstellen.'],
        'Typische Vorausdeutungen: „Das sollte sich bald … herausstellen.“, „Noch ahnte sie nicht, …“.')
    ]
  });

  /* ---------------- 03 MÄRCHEN, FABELN, SAGEN ---------------- */
  D.lesson({
    slug: 'maerchen', n: 1, title: 'Merkmale von Märchen', stage: 'basis5',
    klp: 'Texte: Merkmale von Märchen erkennen und für eigenes Schreiben nutzen',
    goal: 'Du erkennst typische Märchenmerkmale und kannst sie benennen.',
    explain: '<ul><li>Anfang: <b>„Es war einmal …“</b></li><li><b>unbestimmte</b> Zeit und unbestimmter Ort</li><li>Figuren sind klar <b>gut oder böse</b></li><li><b>Zauberwesen</b>, sprechende Tiere, Zaubergegenstände</li><li><b>magische Zahlen</b>: 3, 7, 12</li><li>Der Held / die Heldin besteht <b>Prüfungen</b></li><li><b>glückliches Ende</b>: Das Gute siegt.</li></ul>',
    example: '<p class="ex"><mark>Es war einmal</mark> ein armer Müller, der hatte <mark>drei</mark> Töchter. Die jüngste war gütig, die älteren waren neidisch. Eines Tages sprach ein <mark>Frosch</mark> zu ihr …</p>',
    rule: 'Märchen: „Es war einmal“, gut gegen böse, Zauber, 3/7/12, Prüfungen, gutes Ende.',
    A: [
      mc('q01', 'Wie beginnt ein Märchen typischerweise?', ['Es war einmal …', 'Am 12. Mai 2024 …', 'Liebe Leserinnen und Leser …', 'Zutaten für vier Personen …'], 0,
        '„Es war einmal“ zeigt sofort: Jetzt kommt ein Märchen, die Zeit ist unbestimmt.'),
      mc('q02', 'Welche Zahl kommt in Märchen besonders oft vor?', ['3', '5', '10', '100'], 0,
        'Drei Brüder, drei Wünsche, drei Prüfungen: Die 3 ist eine magische Zahl, ebenso 7 und 12.'),
      mat('q03', 'Ordne das Merkmal dem Beispiel zu.', [['unbestimmte Zeit', 'Vor langer, langer Zeit …'], ['magische Zahl', 'Sie musste sieben Jahre schweigen.'], ['Zauberwesen', 'Eine Fee erschien am Brunnen.'], ['typischer Schluss', 'Und wenn sie nicht gestorben sind, dann leben sie noch heute.']],
        'Diese Merkmale findest du in vielen Märchen der Brüder Grimm.'),
      mc('q04', 'Wie endet ein Märchen meistens?', ['Das Gute siegt, das Böse wird bestraft.', 'Das Böse gewinnt.', 'Es endet mit einer offenen Frage.', 'Es endet mit einer Zeitangabe.'], 0,
        'Märchen haben fast immer ein glückliches Ende für die guten Figuren.'),
      inp('q05', 'Ergänze den typischen Märchenschluss:<br>„Und wenn sie nicht gestorben sind, dann ___ sie noch heute.“', ['leben'],
        'Der Satz lautet: „… dann <b>leben</b> sie noch heute.“')
    ],
    B: [
      mc('q06', 'Welcher Satz stammt <b>nicht</b> aus einem Märchen?', ['Am 3. Mai fuhr Familie Becker mit dem Zug nach Köln.', 'Da sprach der Frosch: „Ich helfe dir.“', 'Die Königstochter musste drei Rätsel lösen.', 'Der Wolf hatte ein böses Herz.'], 0,
        'Ein genaues Datum und ein echter Ort passen nicht zum Märchen. Märchen spielen „irgendwann, irgendwo“.'),
      mc('q07', 'Was ist typisch für Märchenfiguren?', ['Sie sind klar gut oder böse.', 'Sie haben immer Smartphones.', 'Sie heißen alle gleich.', 'Sie sind echte, bekannte Menschen.'], 0,
        'Märchenfiguren sind einfach gezeichnet: die gütige Tochter, die böse Stiefmutter.'),
      ord('q08', 'Bringe die Märchenhandlung in eine sinnvolle Reihenfolge.', ['Die Heldin verlässt ihr Zuhause.', 'Ein altes Weiblein schenkt ihr einen Zauberring.', 'Mit dem Ring besteht sie drei Prüfungen.', 'Sie kehrt glücklich nach Hause zurück.'],
        'Typischer Ablauf: Aufbruch → Hilfe → Prüfungen → glückliche Rückkehr.'),
      inp('q09', 'Wie lautet der typische Anfang eines Märchens? Schreibe die drei Wörter.', ['Es war einmal'],
        'Der Märchenanfang heißt: <b>Es war einmal</b>.'),
      mc('q10', 'Warum sind Orte im Märchen oft unbestimmt (z. B. „in einem fernen Königreich“)?', ['Damit die Geschichte überall und jederzeit spielen könnte.', 'Weil der Erzähler den Ort vergessen hat.', 'Weil Märchen immer in Deutschland spielen.', 'Damit man den Ort auf einer Karte findet.'], 0,
        'Märchen wollen zeitlos sein. Ein unbestimmter Ort passt dazu.')
    ]
  });

  var rabe = '<p class="ex small">„Ein Rabe saß mit einem Stück Käse auf einem Ast. Der Fuchs lobte seine wunderschöne Stimme. Stolz öffnete der Rabe den Schnabel, um zu singen – und der Käse fiel dem Fuchs direkt ins Maul.“</p>';
  D.lesson({
    slug: 'maerchen', n: 2, title: 'Fabeln und Sagen', stage: 'neu6',
    klp: 'Texte: Fabeln und Sagen als Textsorten unterscheiden; Lehre erschließen',
    goal: 'Du unterscheidest Fabel, Sage und Märchen und erschließt die Lehre einer Fabel.',
    explain: '<p><b>Fabel</b>: kurze Geschichte, in der <b>Tiere wie Menschen</b> handeln (Fuchs = listig, Löwe = mächtig, Lamm = schwach). Aufbau: Ausgangslage → Rede und Gegenrede → überraschende Lösung → <b>Lehre (Moral)</b>.</p>' +
      '<p><b>Sage</b>: spielt an einem <b>bestimmten, wirklichen Ort</b>, hat oft einen <b>wahren Kern</b> und erklärt etwas, z. B. einen Ortsnamen oder einen Felsen. Oft gibt es übernatürliche Wesen.</p>',
    example: rabe + '<p>Lehre: <i>Traue keinem Schmeichler.</i> Der Fuchs lobt nur, um etwas zu bekommen.</p>',
    rule: 'Fabel: Tiere + Lehre. Sage: bestimmter Ort + wahrer Kern. Märchen: unbestimmt + Zauber.',
    A: [
      mat('q01', 'Welche Eigenschaft hat das Tier meist in Fabeln?', [['Fuchs', 'listig'], ['Löwe', 'mächtig'], ['Lamm', 'schwach und unschuldig'], ['Esel', 'störrisch']],
        'Fabeltiere stehen für menschliche Eigenschaften. So erkennt man das Verhalten sofort.'),
      mc('q02', 'Was steht oft am Ende einer Fabel?', ['eine Lehre (Moral)', 'ein Rezept', 'eine Ortsangabe', 'ein Reim'], 0,
        'Fabeln wollen etwas lehren. Die Lehre wird oft am Schluss ausgesprochen.'),
      mc('q03', 'Was unterscheidet eine Sage von einem Märchen?', ['Eine Sage spielt an einem bestimmten, wirklichen Ort und hat oft einen wahren Kern.', 'Eine Sage beginnt immer mit „Es war einmal“.', 'In Sagen gibt es nie übernatürliche Wesen.', 'Sagen sind immer Gedichte.'], 0,
        'Sagen nennen echte Orte (Berge, Burgen, Flüsse). Märchen spielen irgendwo.'),
      mc('q04', rabe + 'Welche Lehre passt?', ['Traue keinem Schmeichler.', 'Raben singen schön.', 'Käse ist gesund.', 'Füchse fressen keinen Käse.'], 0,
        'Der Fuchs schmeichelt, um den Käse zu bekommen. Die Lehre warnt vor falschem Lob.'),
      inp('q05', 'Wie nennt man die Lehre einer Fabel mit einem Fremdwort? (5 Buchstaben)', ['Moral', 'die Moral'],
        'Die Lehre einer Fabel heißt <b>Moral</b>.')
    ],
    B: [
      mc('q06', 'Welcher Text ist eine Sage?', ['Eine Geschichte erklärt, warum ein Felsen am Rhein „Teufelsstein“ heißt.', 'Ein Hase läuft mit einer Schildkröte um die Wette.', 'Eine Anleitung zum Basteln einer Laterne.', 'Ein Gedicht über den Mond.'], 0,
        'Die Sage erklärt einen Namen an einem bestimmten Ort. Das Wettrennen ist eine Fabel.'),
      mc('q07', 'Wie ist eine Fabel meistens aufgebaut?', ['Ausgangslage – Rede und Gegenrede – Lösung – Lehre', 'Einleitung – Zutaten – Zubereitung', 'Strophe – Refrain – Strophe', 'Datum – Ort – Unterschrift'], 0,
        'Die Tiere sprechen miteinander, dann kommt eine überraschende Wendung und die Lehre.'),
      mat('q08', 'Ordne der Textsorte ihr Merkmal zu.', [['Märchen', 'beginnt mit „Es war einmal“'], ['Fabel', 'sprechende Tiere und eine Lehre'], ['Sage', 'bestimmter Ort und wahrer Kern'], ['Sachtext', 'informiert sachlich']],
        'Wer die Merkmale kennt, kann Texte schnell einordnen.'),
      mc('q09', 'Warum handeln in Fabeln Tiere wie Menschen?', ['Man erkennt menschliches Verhalten, ohne einen bestimmten Menschen zu kritisieren.', 'Weil Tiere wirklich sprechen können.', 'Weil Fabeln nur für Kleinkinder sind.', 'Damit die Texte länger werden.'], 0,
        'Die Tiere sind wie ein Spiegel. Früher konnte man so auch Mächtige vorsichtig kritisieren.'),
      inp('q10', 'Welches Tier steht in Fabeln meist für List und Schlauheit?', ['Fuchs', 'der Fuchs'],
        'Der <b>Fuchs</b> ist das klassische listige Fabeltier.')
    ]
  });
})(window.DK6Data);
