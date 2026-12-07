/* Module 07–09: Wörter · Sätze · Verben */
(function (D) {
  'use strict';
  var mc = D.mc, inp = D.inp, ord = D.ord, mat = D.mat, mark = D.mark;

  D.module({ n: 7, slug: 'woerter', title: 'Wörter', sub: 'Wortarten, Wortbildung, Wortfamilien', field: 'Sprache' });
  D.module({ n: 8, slug: 'saetze', title: 'Sätze', sub: 'Kasus, Satzglieder, Umstellprobe', field: 'Sprache' });
  D.module({ n: 9, slug: 'verben', title: 'Verben', sub: 'Zeitformen erkennen und verwenden', field: 'Sprache' });

  /* ---------------- 07 WÖRTER ---------------- */
  D.lesson({
    slug: 'woerter', n: 1, title: 'Wortarten bestimmen', stage: 'basis5',
    klp: 'Sprache: Wortarten unterscheiden und mit Proben bestimmen',
    goal: 'Du bestimmst Nomen, Verben, Adjektive, Pronomen, Präpositionen und Konjunktionen.',
    explain: '<table class="mini"><tr><td><span class="wa n">Nomen</span></td><td>Lebewesen, Dinge, Gedanken – groß geschrieben, Artikelprobe: <i>der Hund, die Freundschaft</i></td></tr>' +
      '<tr><td><span class="wa v">Verb</span></td><td>Tätigkeit, Vorgang – lässt sich konjugieren: <i>ich lese, du liest</i></td></tr>' +
      '<tr><td><span class="wa a">Adjektiv</span></td><td>Eigenschaft – Steigerungsprobe: <i>schnell, schneller, am schnellsten</i></td></tr>' +
      '<tr><td><span class="wa p">Pronomen</span></td><td>steht für ein Nomen: <i>er, sie, es, mein, dieser</i></td></tr>' +
      '<tr><td><span class="wa x">Präposition</span></td><td>Verhältniswort: <i>auf, unter, mit, wegen</i></td></tr>' +
      '<tr><td><span class="wa x">Konjunktion</span></td><td>verbindet: <i>und, oder, aber, weil, dass</i></td></tr></table>',
    example: '<p class="ex"><span class="wa x">Der</span> <span class="wa a">kleine</span> <span class="wa n">Hund</span> <span class="wa v">spielt</span> <span class="wa x">mit</span> <span class="wa p">seinem</span> <span class="wa n">Ball</span>.</p><p>Der = Artikel, kleine = Adjektiv, Hund = Nomen, spielt = Verb, mit = Präposition, seinem = Pronomen, Ball = Nomen.</p>',
    rule: 'Artikelprobe → Nomen. Konjugieren → Verb. Steigern → Adjektiv.',
    A: [
      mark('q01', 'Tippe alle <b>Nomen</b> an.', 'Der kleine Hund spielt im Garten mit einem Ball.', [2, 5, 8],
        'Hund, Garten, Ball: Vor alle passt ein Artikel (der Hund, der Garten, der Ball).', 'Mache die Artikelprobe.'),
      mark('q02', 'Tippe alle <b>Verben</b> an.', 'Mia liest ein Buch und trinkt Tee.', [1, 5],
        '„liest“ und „trinkt“ kann man konjugieren: ich lese, ich trinke.'),
      mc('q03', 'Mit welcher Probe erkennst du ein Adjektiv?', ['Steigerungsprobe', 'Artikelprobe', 'Ersatzprobe', 'Weglassprobe'], 0,
        'Die meisten Adjektive kann man steigern: schnell – schneller – am schnellsten.'),
      mat('q04', 'Ordne die Wortart zu.', [['unter', 'Präposition'], ['weil', 'Konjunktion'], ['sie', 'Pronomen'], ['freundlich', 'Adjektiv']],
        'Präpositionen zeigen Verhältnisse, Konjunktionen verbinden, Pronomen stehen für Nomen.'),
      inp('q05', 'Welche Wortart ist <b>Freundschaft</b>?', ['Nomen', 'Substantiv', 'Hauptwort', 'ein Nomen'],
        '„die Freundschaft“ – die Artikelprobe zeigt: ein <b>Nomen</b>, auch wenn man es nicht anfassen kann.')
    ],
    B: [
      mark('q06', 'Tippe alle <b>Adjektive</b> an.', 'Das alte Fahrrad hat einen neuen, roten Sattel.', [1, 5, 6],
        'alt, neu, rot: Sie beschreiben Eigenschaften und lassen sich (außer bei Farben) steigern.'),
      mc('q07', 'Welches Wort ist eine <b>Präposition</b>?', ['auf', 'laufen', 'Haus', 'grün'], 0,
        '„auf“ zeigt ein Verhältnis: auf dem Tisch.'),
      mc('q08', 'Warum schreibt man „das Laufen“ groß?', ['Weil ein Artikel davorsteht und es als Nomen gebraucht wird.', 'Weil es am Satzanfang steht.', 'Weil alle Verben groß geschrieben werden.', 'Weil es ein Adjektiv ist.'], 0,
        'Verben werden zu Nomen, wenn ein Artikel davorsteht: <b>das</b> Laufen.'),
      inp('q09', 'Steigere: schnell – schneller – am ___', ['schnellsten'],
        'Die höchste Stufe (Superlativ) heißt: am <b>schnellsten</b>.'),
      mark('q10', 'Tippe alle <b>Pronomen</b> an.', 'Er gibt ihr das Heft, weil sie es braucht.', [0, 2, 6, 7],
        'Er, ihr, sie, es stehen für Personen oder Dinge. „das“ ist hier ein Artikel vor „Heft“.')
    ]
  });

  D.lesson({
    slug: 'woerter', n: 2, title: 'Wortbildung, Wortfamilie, Wortfeld', stage: 'neu6',
    klp: 'Sprache: Wortbildung (Zusammensetzung, Ableitung) und Wortfamilien untersuchen; Wortfelder nutzen',
    goal: 'Du erkennst Zusammensetzungen und Ableitungen und unterscheidest Wortfamilie und Wortfeld.',
    explain: '<p><b>Zusammensetzung</b>: Bestimmungswort + <b>Grundwort</b>. Das Grundwort steht hinten und bestimmt den Artikel: <i>das Haus + <b>die Tür</b> → <b>die</b> Haustür</i>.</p>' +
      '<p><b>Ableitung</b>: Vorsilbe (<i>ver-, be-, un-</i>) oder Nachsilbe (<i>-ung, -heit, -keit, -lich, -bar</i>): <i>erklären → Erklärung</i>.</p>' +
      '<p><b>Wortfamilie</b>: gleicher Wortstamm (<i>fahren, Fahrer, Abfahrt</i>). <b>Wortfeld</b>: ähnliche Bedeutung (<i>gehen, laufen, schleichen</i>).</p>',
    example: '<p class="ex">Schul<b>tasche</b> → Grundwort „Tasche“ → <b>die</b> Schultasche.<br>frei + <mark>heit</mark> → die Freiheit (Ableitung).</p>',
    rule: 'Grundwort hinten bestimmt den Artikel. Wortfamilie = gleicher Stamm, Wortfeld = ähnliche Bedeutung.',
    A: [
      mc('q01', 'Welcher Artikel gehört zu <b>Haustür</b>?', ['die', 'das', 'der', 'den'], 0,
        'Das Grundwort ist „Tür“ (die Tür) → <b>die</b> Haustür.', 'Schau auf den letzten Teil des Wortes.'),
      mat('q02', 'Wie ist das Wort gebildet?', [['Schultasche', 'Zusammensetzung aus zwei Nomen'], ['Freiheit', 'Ableitung mit Nachsilbe -heit'], ['verlaufen', 'Ableitung mit Vorsilbe ver-'], ['Großstadt', 'Zusammensetzung aus Adjektiv und Nomen']],
        'Zusammensetzungen bestehen aus selbstständigen Wörtern, Ableitungen aus Wort + Silbe.'),
      mc('q03', 'Welches Wort gehört <b>nicht</b> zur Wortfamilie „fahren“?', ['Farbe', 'Fahrer', 'Abfahrt', 'Fahrrad'], 0,
        '„Farbe“ klingt ähnlich, hat aber einen anderen Wortstamm.'),
      inp('q04', 'Bilde aus dem Verb <b>erklären</b> ein Nomen mit „-ung“.', ['Erklärung', 'die Erklärung'],
        'erklären → die <b>Erklärung</b>. Wörter auf -ung sind Nomen und werden groß geschrieben.', null, 'strict'),
      mc('q05', 'Was ist ein <b>Wortfeld</b>?', ['Wörter mit ähnlicher Bedeutung, z. B. gehen, laufen, rennen', 'Wörter mit gleichem Wortstamm, z. B. fahren, Fahrer', 'alle Wörter mit drei Silben', 'Wörter, die sich reimen'], 0,
        'Ein Wortfeld hilft dir, abwechslungsreich zu schreiben.')
    ],
    B: [
      mc('q06', 'Aus welchen Wörtern besteht <b>Fußballschuh</b>?', ['Fuß + Ball + Schuh', 'Fuß + Ballschuh + Ball', 'Fußball + schuhen', 'Fuß + Schuh'], 0,
        'Drei Nomen werden zusammengesetzt. Grundwort: Schuh → der Fußballschuh.'),
      inp('q07', 'Bilde aus <b>essen</b> ein Adjektiv mit „-bar“.', ['essbar'],
        'essen → <b>essbar</b> (man kann es essen). Adjektive schreibt man klein.', null, 'strict'),
      mat('q08', 'Ordne zu.', [['fahren, Fahrer, Fahrt', 'Wortfamilie'], ['sagen, rufen, flüstern', 'Wortfeld'], ['Haustür', 'Zusammensetzung'], ['Schönheit', 'Ableitung']],
        'Gleicher Stamm = Wortfamilie, ähnliche Bedeutung = Wortfeld.'),
      mc('q09', 'Welches Wort hat das Grundwort <b>Haus</b>?', ['Baumhaus', 'Haustier', 'Hausaufgabe', 'Haustür'], 0,
        'Das Grundwort steht hinten: Baum<b>haus</b>. Bei Haustier ist „Tier“ das Grundwort.'),
      inp('q10', 'Aus welchem Adjektiv ist <b>Freundlichkeit</b> abgeleitet?', ['freundlich'],
        'freundlich + keit → die Freundlichkeit.')
    ]
  });

  /* ---------------- 08 SÄTZE ---------------- */
  D.lesson({
    slug: 'saetze', n: 1, title: 'Die vier Fälle (Kasus)', stage: 'basis5',
    klp: 'Sprache: Kasus erfragen und in Wortgruppen richtig verwenden',
    goal: 'Du erfragst die vier Fälle und verwendest Artikel im richtigen Kasus.',
    explain: '<table class="mini cases"><tr><th>Fall</th><th>Frage</th><th>männlich</th><th>weiblich</th><th>sächlich</th></tr>' +
      '<tr><td>Nominativ</td><td>Wer/Was?</td><td>der</td><td>die</td><td>das</td></tr>' +
      '<tr><td>Genitiv</td><td>Wessen?</td><td>des</td><td>der</td><td>des</td></tr>' +
      '<tr><td>Dativ</td><td>Wem?</td><td>dem</td><td>der</td><td>dem</td></tr>' +
      '<tr><td>Akkusativ</td><td>Wen/Was?</td><td>den</td><td>die</td><td>das</td></tr></table>' +
      '<p>Nach <b>mit, bei, nach, von, zu, aus</b> steht immer der Dativ.</p>',
    example: '<p class="ex"><mark>Der Hund</mark> (Wer? → Nom.) bringt <mark>dem Kind</mark> (Wem? → Dat.) <mark>den Stock</mark> (Wen/Was? → Akk.).</p>',
    rule: 'Wer? Nom. · Wessen? Gen. · Wem? Dat. · Wen? Akk.',
    A: [
      mc('q01', 'Mit welcher Frage ermittelst du den <b>Dativ</b>?', ['Wem?', 'Wer?', 'Wessen?', 'Wen?'], 0,
        'Dativ = Wem-Fall: Wem hilfst du? – <b>dem</b> Freund.'),
      mc('q02', '„Tom wirft <b>den Ball</b>.“ In welchem Fall steht „den Ball“?', ['Akkusativ', 'Nominativ', 'Dativ', 'Genitiv'], 0,
        'Wen oder was wirft Tom? → den Ball → Akkusativ.'),
      inp('q03', 'Ergänze den Artikel im Dativ: „Ich helfe ___ Mann.“', ['dem'],
        'helfen → Wem? → <b>dem</b> Mann.'),
      mat('q04', 'Ordne der Frage den Fall zu.', [['Wer oder was?', 'Nominativ'], ['Wessen?', 'Genitiv'], ['Wem?', 'Dativ'], ['Wen oder was?', 'Akkusativ']],
        'Die Fragen helfen dir, den Kasus sicher zu bestimmen.'),
      mc('q05', '„Das Fahrrad <b>meines Bruders</b> ist neu.“ In welchem Fall steht „meines Bruders“?', ['Genitiv', 'Dativ', 'Akkusativ', 'Nominativ'], 0,
        'Wessen Fahrrad? → meines Bruders → Genitiv.')
    ],
    B: [
      mc('q06', '„Wir schenken <b>der Lehrerin</b> Blumen.“ In welchem Fall steht „der Lehrerin“?', ['Dativ', 'Nominativ', 'Genitiv', 'Akkusativ'], 0,
        'Wem schenken wir Blumen? → der Lehrerin → Dativ. Achtung: „der“ kann bei weiblichen Nomen Dativ oder Genitiv sein – die Frage entscheidet.'),
      inp('q07', 'Ergänze den Artikel im Akkusativ: „Ich sehe ___ Hund.“', ['den'],
        'Wen sehe ich? → <b>den</b> Hund.'),
      mark('q08', 'Tippe die zwei Wörter an, die im <b>Nominativ</b> stehen.', 'Der Hund bringt dem Kind den Stock.', [0, 1],
        'Wer bringt? → Der Hund (Nominativ).'),
      mc('q09', 'Welcher Satz ist richtig?', ['Ich gebe dem Hund einen Knochen.', 'Ich gebe den Hund einen Knochen.', 'Ich gebe der Hund einen Knochen.', 'Ich gebe dem Hund einem Knochen.'], 0,
        'Wem? → dem Hund (Dativ). Wen/Was? → einen Knochen (Akkusativ).'),
      mc('q10', 'Nach der Präposition <b>mit</b> steht immer der …', ['Dativ', 'Akkusativ', 'Genitiv', 'Nominativ'], 0,
        'mit + Dativ: mit <b>dem</b> Rad, mit <b>der</b> Freundin.')
    ]
  });

  D.lesson({
    slug: 'saetze', n: 2, title: 'Satzglieder und Umstellprobe', stage: 'neu6',
    klp: 'Sprache: Satzglieder mit Umstell- und Ersatzprobe ermitteln',
    goal: 'Du ermittelst Satzglieder mit der Umstellprobe und bestimmst sie.',
    explain: '<p>Ein <b>Satzglied</b> ist, was bei der <b>Umstellprobe</b> zusammenbleibt.</p>' +
      '<p class="ex">Am Morgen | füttert | meine Schwester | die Katze.<br>Meine Schwester | füttert | am Morgen | die Katze.</p>' +
      '<ul><li><span class="sg s">Subjekt</span> Wer oder was?</li><li><span class="sg p">Prädikat</span> Was tut …? – steht im Aussagesatz an 2. Stelle</li><li><span class="sg o">Akkusativobjekt</span> Wen oder was? · <span class="sg o">Dativobjekt</span> Wem?</li><li><span class="sg a">adverbiale Bestimmung</span> Wann? Wo? Wie? Warum?</li></ul>',
    example: '<p class="ex"><span class="sg a">Am Morgen</span> <span class="sg p">füttert</span> <span class="sg s">meine Schwester</span> <span class="sg o">die Katze</span>.</p>',
    rule: 'Umstellprobe: Was zusammenbleibt, ist ein Satzglied. Verb an 2. Stelle.',
    A: [
      mc('q01', 'Wie viele Satzglieder hat der Satz „Am Morgen füttert meine Schwester die Katze.“?', ['4', '3', '6', '7'], 0,
        'Am Morgen | füttert | meine Schwester | die Katze → 4 Satzglieder.', 'Stelle den Satz um. Was bleibt zusammen?'),
      ord('q02', 'Stelle den Satz um. Beginne mit „Morgen“.<br><i>Wir fahren morgen mit dem Bus ins Museum.</i>', ['Morgen', 'fahren', 'wir', 'mit', 'dem', 'Bus', 'ins', 'Museum.'],
        'Das Verb bleibt an zweiter Stelle: Morgen <b>fahren</b> wir …'),
      mark('q03', 'Tippe das <b>Prädikat</b> an.', 'Im Sommer schwimmen wir oft im See.', [2],
        'Was tun wir? → schwimmen. Das Prädikat steht an zweiter Satzgliedstelle.'),
      mc('q04', '„Lena schenkt <b>dem Opa</b> ein Bild.“ Welches Satzglied ist „dem Opa“?', ['Dativobjekt', 'Subjekt', 'Akkusativobjekt', 'Prädikat'], 0,
        'Wem schenkt Lena ein Bild? → dem Opa → Dativobjekt.'),
      mat('q05', 'Ordne der Frage das Satzglied zu.', [['Wer oder was?', 'Subjekt'], ['Was tut jemand?', 'Prädikat'], ['Wen oder was?', 'Akkusativobjekt'], ['Wem?', 'Dativobjekt']],
        'Mit diesen Fragen bestimmst du Satzglieder.')
    ],
    B: [
      mark('q06', 'Tippe alle Wörter des <b>Subjekts</b> an.', 'Gestern hat unsere Klasse ein Theaterstück gesehen.', [2, 3],
        'Wer hat gesehen? → unsere Klasse. Beide Wörter gehören zum Subjekt.'),
      mc('q07', 'Wo steht das gebeugte Verb im Aussagesatz?', ['an zweiter Satzgliedstelle', 'immer ganz am Anfang', 'immer am Ende', 'egal wo'], 0,
        'Im Aussagesatz ist das Verb an Position 2 – egal, was vorne steht.'),
      mc('q08', '„<b>Wegen des Regens</b> blieben wir zu Hause.“ Welche Frage beantwortet das Satzglied?', ['Warum?', 'Wo?', 'Wann?', 'Wer?'], 0,
        'Wegen des Regens = Grund → adverbiale Bestimmung des Grundes (Warum?).'),
      inp('q09', '„Paul repariert das Fahrrad.“ Schreibe das <b>Akkusativobjekt</b> ab.', ['das Fahrrad'],
        'Wen oder was repariert Paul? → <b>das Fahrrad</b>.'),
      mark('q10', 'Tippe alle Teile des <b>Prädikats</b> an.', 'Wir haben den Kuchen gestern gebacken.', [1, 5],
        'Im Perfekt ist das Prädikat zweiteilig: haben … gebacken (Satzklammer).')
    ]
  });

  /* ---------------- 09 VERBEN ---------------- */
  D.lesson({
    slug: 'verben', n: 1, title: 'Zeitformen erkennen', stage: 'basis5',
    klp: 'Sprache: Tempusformen erkennen und bilden',
    goal: 'Du erkennst Präsens, Präteritum, Perfekt und Futur und bildest sie.',
    explain: '<table class="mini"><tr><td>Präsens</td><td>sie spielt</td></tr><tr><td>Präteritum</td><td>sie spielte · sie lief</td></tr><tr><td>Perfekt</td><td>sie hat gespielt · sie ist gelaufen</td></tr><tr><td>Futur I</td><td>sie wird spielen</td></tr></table>' +
      '<p>Das <b>Perfekt</b> bildet man mit <b>haben</b> oder <b>sein</b> + <b>Partizip II</b>. Verben der Bewegung (laufen, fahren) nehmen meist „sein“.</p>',
    example: '<p class="ex">Gestern <mark>lief</mark> ich zur Schule. (Präteritum)<br>Ich <mark>bin</mark> zur Schule <mark>gelaufen</mark>. (Perfekt)</p>',
    rule: 'Perfekt = haben/sein + Partizip II. Futur = werden + Infinitiv.',
    A: [
      mc('q01', '„Ich habe gelesen.“ Welche Zeitform ist das?', ['Perfekt', 'Präteritum', 'Präsens', 'Futur I'], 0,
        '„habe“ + Partizip II „gelesen“ → Perfekt.'),
      mat('q02', 'Ordne die Zeitform zu.', [['Sie spielt.', 'Präsens'], ['Sie spielte.', 'Präteritum'], ['Sie hat gespielt.', 'Perfekt'], ['Sie wird spielen.', 'Futur I']],
        'Achte auf Endungen (-te) und Hilfsverben (haben, werden).'),
      inp('q03', 'Setze ins Präteritum: „Ich gehe nach Hause.“', ['Ich ging nach Hause.'],
        'gehen ist ein starkes Verb: ich <b>ging</b>.'),
      mc('q04', 'Wie bildet man das Perfekt?', ['haben oder sein + Partizip II', 'werden + Infinitiv', 'nur mit der Endung -te', 'Präsens + gestern'], 0,
        'Beispiel: ich <b>habe</b> gespielt, ich <b>bin</b> gelaufen.'),
      mc('q05', 'Welches Verb bildet das Perfekt mit <b>sein</b>?', ['laufen', 'spielen', 'lesen', 'essen'], 0,
        'Ich <b>bin</b> gelaufen – Bewegung von A nach B.')
    ],
    B: [
      mc('q06', '„Wir werden morgen ins Kino gehen.“ Welche Zeitform ist das?', ['Futur I', 'Präsens', 'Perfekt', 'Präteritum'], 0,
        'werden + Infinitiv → Futur I.'),
      inp('q07', 'Wie heißt das Partizip II von <b>schreiben</b>?', ['geschrieben'],
        'schreiben – schrieb – <b>geschrieben</b>.', null, 'strict'),
      mark('q08', 'Tippe das Verb im <b>Präteritum</b> an.', 'Gestern bellte der Hund laut, heute schläft er und morgen spielt er wieder.', [1],
        '„bellte“ hat die Präteritum-Endung -te. „schläft“ und „spielt“ stehen im Präsens.'),
      mc('q09', 'Wie heißt das Präteritum von <b>sein</b> (ich)?', ['ich war', 'ich bin', 'ich wäre', 'ich seid'], 0,
        'sein: ich bin (Präsens) – ich <b>war</b> (Präteritum).'),
      ord('q10', 'Bilde einen Satz im Perfekt.', ['Wir', 'sind', 'gestern', 'ins', 'Schwimmbad', 'gefahren.'],
        'Hilfsverb an Position 2, Partizip am Ende: Wir <b>sind</b> … <b>gefahren</b>.')
    ]
  });

  D.lesson({
    slug: 'verben', n: 2, title: 'Zeitformen sinnvoll verwenden', stage: 'neu6',
    klp: 'Sprache: Tempusformen funktional verwenden (u. a. Plusquamperfekt für Vorzeitigkeit)',
    goal: 'Du wählst die passende Zeitform und drückst mit dem Plusquamperfekt Vorzeitigkeit aus.',
    explain: '<ul><li>schriftlich erzählen und berichten: <b>Präteritum</b></li><li>mündlich von Vergangenem erzählen: meist <b>Perfekt</b></li><li>beschreiben, anleiten: <b>Präsens</b></li><li>etwas geschah <b>noch früher</b> als die Vergangenheit: <b>Plusquamperfekt</b> = hatte/war + Partizip II</li></ul>' +
      '<p class="formula">Nachdem sie gegessen <b>hatte</b>, ging sie spazieren.</p>',
    example: '<p class="ex">Als wir am Bahnsteig ankamen (Präteritum), <mark>war</mark> der Zug schon <mark>abgefahren</mark> (Plusquamperfekt) – das passierte vorher.</p>',
    rule: 'Plusquamperfekt = hatte/war + Partizip II – für das, was vorher geschah.',
    A: [
      mc('q01', 'Welche Zeitform nutzt man beim <b>schriftlichen</b> Erzählen meist?', ['Präteritum', 'Präsens', 'Futur I', 'Imperativ'], 0,
        'Geschichten und Berichte stehen meist im Präteritum.'),
      mc('q02', '„Nachdem sie gegessen hatte, ging sie spazieren.“ – „gegessen hatte“ ist …', ['Plusquamperfekt', 'Perfekt', 'Präteritum', 'Futur'], 0,
        'hatte + Partizip II = Plusquamperfekt. Das Essen geschah vor dem Spaziergang.'),
      inp('q03', 'Ergänze im Plusquamperfekt (abfahren):<br>„Als wir ankamen, ___ der Zug schon ___.“ Schreibe beide Wörter.', ['war abgefahren', 'war … abgefahren', 'war, abgefahren'],
        '„abfahren“ bildet das Perfekt mit sein → Plusquamperfekt: <b>war</b> … <b>abgefahren</b>.'),
      mc('q04', 'Welche Zeitform passt in eine Vorgangsbeschreibung?', ['Präsens', 'Präteritum', 'Plusquamperfekt', 'Perfekt'], 0,
        'Anleitungen gelten jederzeit: Du <b>schneidest</b> das Papier.'),
      mat('q05', 'Ordne die Präteritumform zu.', [['singen', 'sang'], ['nehmen', 'nahm'], ['bleiben', 'blieb'], ['finden', 'fand']],
        'Starke Verben ändern im Präteritum den Stammvokal.')
    ],
    B: [
      mc('q06', 'Warum passt das Perfekt gut, wenn du jemandem etwas erzählst?', ['Im Mündlichen erzählt man Vergangenes meist im Perfekt.', 'Weil Perfekt die Zukunft ausdrückt.', 'Weil Präteritum verboten ist.', 'Weil es kürzer ist.'], 0,
        '„Ich habe gestern Fußball gespielt.“ klingt im Gespräch natürlicher als „Ich spielte …“.'),
      inp('q07', 'Präteritum von <b>denken</b>: „Er ___ an seine Oma.“', ['dachte'],
        'denken – <b>dachte</b> – gedacht (Mischverb).', null, 'strict'),
      mc('q08', 'Welcher Satz zeigt richtig, dass etwas <b>vorher</b> passierte?', ['Nachdem Ali die Hausaufgaben gemacht hatte, spielte er Fußball.', 'Nachdem Ali die Hausaufgaben macht, spielte er Fußball.', 'Nachdem Ali die Hausaufgaben gemacht hat, spielte er Fußball.', 'Nachdem Ali Hausaufgaben machte, spielt er Fußball.'], 0,
        'Hauptsatz im Präteritum → „nachdem“-Satz im Plusquamperfekt (hatte gemacht).'),
      mc('q09', 'Welches Verb ist <b>schwach</b> (regelmäßig)?', ['spielen – spielte – gespielt', 'gehen – ging – gegangen', 'singen – sang – gesungen', 'fahren – fuhr – gefahren'], 0,
        'Schwache Verben bilden das Präteritum mit -te und ändern den Stamm nicht.'),
      ord('q10', 'Bilde einen Satz mit Plusquamperfekt.', ['Nachdem', 'es', 'aufgehört', 'hatte', 'zu', 'regnen,', 'gingen', 'wir', 'raus.'],
        'Im „nachdem“-Satz steht das Plusquamperfekt (aufgehört hatte), im Hauptsatz das Präteritum (gingen).')
    ]
  });
})(window.DK6Data);
