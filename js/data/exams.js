/* Probe-Klassenarbeiten (3 × 11) und Abschlusschecks (4 × 10).
 * Eigener Aufgabenpool: keine Aufgabe wiederholt eine Übungsaufgabe. */
(function (D) {
  'use strict';
  var mc = D.mc, inp = D.inp, ord = D.ord, mat = D.mat, mark = D.mark;
  var NS = D.NS;
  function sk(s) { return NS + '.' + s; }
  function tag(t, s) { t.skill = sk(s); return t; }
  function exam(key, title, sub, tasks) {
    var id = NS + '.klassenarbeit.' + key;
    D.exams.push({ id: id, title: title, sub: sub, tasks: D.bank(id, tasks) });
  }
  function check(key, title, area, tested, tasks) {
    var id = NS + '.abschluss.' + key;
    D.mastery.push({ id: id, title: title, area: area, tested: tested, tasks: D.bank(id, tasks) });
  }

  exam('probe01', 'Probe-Klassenarbeit 1', 'Gemischt: Sprache, Texte, Rechtschreibung', [
    tag(mc('q01', '„Ich leihe <b>meiner Freundin</b> ein Buch.“ In welchem Fall steht „meiner Freundin“?', ['Dativ', 'Genitiv', 'Akkusativ', 'Nominativ'], 0, 'Wem leihe ich ein Buch? → Dativ.'), 'saetze.lesson01'),
    tag(mark('q02', 'Tippe alle <b>Adjektive</b> an.', 'Der mutige Junge rettete die kleine, nasse Katze.', [1, 5, 6], 'mutig, klein, nass beschreiben Eigenschaften.'), 'woerter.lesson01'),
    tag(inp('q03', 'Schreibe mit Komma ab: „Ich freue mich dass du gewonnen hast.“', ['Ich freue mich, dass du gewonnen hast.'], 'Komma vor „dass“.', null, 'strict'), 'satzbau.lesson01'),
    tag(mc('q04', '„Er hatte den Schlüssel vergessen.“ Welche Zeitform?', ['Plusquamperfekt', 'Perfekt', 'Präteritum', 'Futur I'], 0, 'hatte + Partizip II = Plusquamperfekt.'), 'verben.lesson02'),
    tag(mc('q05', 'Welcher Satz ist richtig?', ['„Das schaffen wir“, sagt Paul.', '„Das schaffen wir.“, sagt Paul.', '„Das schaffen wir“ sagt Paul.', 'Paul sagt „das schaffen wir.“'], 0, 'Nachgestellter Begleitsatz: Punkt entfällt, Komma folgt.'), 'satzbau.lesson02'),
    tag(mc('q06', '„Die Sterne tanzen am Himmel.“ Welches Sprachbild ist das?', ['Personifikation', 'Vergleich', 'Lautmalerei', 'Reim'], 0, 'Tanzen ist eine menschliche Tätigkeit.'), 'gedichte.lesson02'),
    tag(mc('q07', 'Ein Text erklärt, warum ein bestimmter Felsen im Harz „Hexentanzplatz“ heißt. Welche Textsorte ist das wahrscheinlich?', ['Sage', 'Fabel', 'Bericht', 'Gedicht'], 0, 'Erklärung eines Ortsnamens an einem wirklichen Ort → Sage.'), 'maerchen.lesson02'),
    tag(inp('q08', 'Schreibe das Wort vollständig: „Wir mü_en jetzt gehen.“', ['müssen'], 'Kurzes ü → ss: müssen.', null, 'strict'), 'rechtschreibung.lesson02'),
    tag(ord('q09', 'Stelle um und beginne mit „Im Winter“: <i>Viele Familien fahren im Winter in die Berge.</i>', ['Im', 'Winter', 'fahren', 'viele', 'Familien', 'in', 'die', 'Berge.'], 'Verb bleibt an zweiter Satzgliedstelle.'), 'saetze.lesson02'),
    tag(mc('q10', '„Sie wusste nicht, dass Tom alles beobachtet hatte.“ Wer erzählt?', ['ein Er-/Sie-Erzähler', 'ein Ich-Erzähler', 'Tom', 'niemand'], 0, 'Die Figur wird mit „sie“ benannt.'), 'erzaehlen.lesson02'),
    tag(mc('q11', 'Welcher Satz passt in einen Bericht?', ['Um 14 Uhr begann das Fußballturnier auf dem Sportplatz.', 'Ich war so aufgeregt, mein Herz hüpfte!', '„Los geht’s!“, schrie Ben begeistert.', 'Das Turnier war einfach mega.'], 0, 'Sachlich, Zeit- und Ortsangabe, Präteritum.'), 'schreiben.lesson02')
  ]);

  exam('probe02', 'Probe-Klassenarbeit 2', 'Gemischt: Rechtschreibung, Argumentieren, Medien', [
    tag(mc('q01', 'Welcher Satz ist richtig geschrieben?', ['Zum Basteln brauchen wir Kleber.', 'Zum basteln brauchen wir Kleber.', 'zum Basteln brauchen wir kleber.', 'Zum Basteln Brauchen wir Kleber.'], 0, '„zum“ ist ein Signalwort → Basteln groß.'), 'rechtschreibung.lesson01'),
    tag(mark('q02', 'Tippe alle Wörter des <b>Subjekts</b> an.', 'Am Abend las die Großmutter eine Geschichte vor.', [3, 4], 'Wer las vor? → die Großmutter.'), 'saetze.lesson02'),
    tag(inp('q03', 'Setze ins Präteritum: „Sie (laufen) zum Bus.“ Schreibe nur das Verb.', ['lief'], 'laufen – lief – gelaufen.', null, 'strict'), 'verben.lesson01'),
    tag(mc('q04', 'Ergänze: „Er sagt, ___ er krank ist.“', ['dass', 'das'], 0, '„dieses“ passt nicht → dass.'), 'rechtschreibung.lesson02'),
    tag(mat('q05', 'Ordne das Reimschema zu.', [['aabb', 'Paarreim'], ['abab', 'Kreuzreim'], ['abba', 'umarmender Reim']], 'Gleiche Buchstaben = gleicher Reimklang.'), 'gedichte.lesson01'),
    tag(mc('q06', '„Ich finde, wir sollten öfter draußen lernen. Zum Beispiel könnten wir im Schulgarten Pflanzen bestimmen.“ Was fehlt im Argument?', ['die Begründung', 'die Meinung', 'das Beispiel', 'nichts'], 0, 'Meinung und Beispiel sind da – das „Warum“ fehlt.'), 'argumentieren.lesson01'),
    tag(mc('q07', 'Welche Reaktion zeigt <b>aktives Zuhören</b>?', ['Habe ich richtig verstanden, dass du lieber am Freitag fahren willst?', 'Mir egal.', 'Ich will aber Montag!', 'Können wir über etwas anderes reden?'], 0, 'Nachfragen zeigt, dass man zuhört.'), 'argumentieren.lesson02'),
    tag(mc('q08', 'Welche Angabe macht eine Webseite vertrauenswürdiger?', ['ein Impressum mit Namen und Anschrift', 'viele Ausrufezeichen', 'blinkende Werbung', 'die Aufforderung, sofort weiterzuleiten'], 0, 'Das Impressum zeigt, wer verantwortlich ist.'), 'medien.lesson02'),
    tag(inp('q09', 'Welcher Artikel gehört zu <b>Fensterbank</b>?', ['die'], 'Grundwort Bank → die Fensterbank.'), 'woerter.lesson02'),
    tag(mc('q10', 'Welches Merkmal passt <b>nicht</b> zum Märchen?', ['Die Handlung spielt am 1. Juli in Dortmund.', 'Ein Frosch kann sprechen.', 'Die Heldin besteht drei Prüfungen.', 'Das Gute siegt am Ende.'], 0, 'Märchen haben keine genauen Daten und echten Orte.'), 'maerchen.lesson01'),
    tag(mc('q11', '„Viele Städte pflanzen mehr Bäume. Bäume spenden im Sommer Schatten und kühlen die Luft. Außerdem bieten sie Vögeln und Insekten einen Lebensraum.“ Was ist die Hauptaussage?', ['Bäume in der Stadt sind nützlich für Menschen und Tiere.', 'Im Sommer ist es heiß.', 'Vögel brauchen Nester.', 'Städte sind groß.'], 0, 'Die Hauptaussage fasst alle Sätze zusammen.'), 'lesen.lesson02')
  ]);

  exam('probe03', 'Probe-Klassenarbeit 3', 'Gemischt: alle Module', [
    tag(mc('q01', '„Wir warten auf <b>den Bus</b>.“ In welchem Fall steht „den Bus“?', ['Akkusativ', 'Dativ', 'Genitiv', 'Nominativ'], 0, '„warten auf“ + Akkusativ: auf wen/was? → den Bus.'), 'saetze.lesson01'),
    tag(mark('q02', 'Tippe alle <b>Nomen</b> an.', 'Nach dem Essen spielen die Kinder im Hof.', [2, 5, 7], 'Essen (nominalisiert), Kinder, Hof.'), 'woerter.lesson01'),
    tag(inp('q03', 'Setze alle Satzzeichen: <i>Kommst du morgen fragt Lea</i><br><small>Du darfst „ “ oder " verwenden.</small>', ['„Kommst du morgen?“, fragt Lea.', '"Kommst du morgen?", fragt Lea.', '“Kommst du morgen?”, fragt Lea.', '»Kommst du morgen?«, fragt Lea.'], 'Fragezeichen bleibt, danach Komma und Begleitsatz.', null, 'strict'), 'satzbau.lesson02'),
    tag(mc('q04', 'Welcher Satz enthält einen <b>Nebensatz</b>?', ['Obwohl es spät war, lasen wir weiter.', 'Es war spät, und wir lasen weiter.', 'Wir lasen weiter.', 'Lies weiter!'], 0, '„Obwohl es spät war“: Konjunktion vorn, Verb am Ende.'), 'satzbau.lesson01'),
    tag(mc('q05', 'Welche Zeitform passt in eine Bastelanleitung?', ['Präsens', 'Plusquamperfekt', 'Präteritum', 'Futur II'], 0, 'Anleitungen stehen im Präsens.'), 'verben.lesson02'),
    tag(mc('q06', '„Seine Worte waren Gold wert.“ Welches Sprachbild?', ['Metapher', 'Vergleich', 'Personifikation', 'Lautmalerei'], 0, 'Ein Bild ohne „wie“ → Metapher.'), 'gedichte.lesson02'),
    tag(mc('q07', 'Welcher Satz baut Spannung durch <b>Verzögerung</b> auf?', ['Langsam, Stufe für Stufe, stieg sie in den dunklen Keller hinab.', 'Sie ging in den Keller.', 'Der Keller war dunkel.', 'Danach war sie im Keller.'], 0, 'Das Geschehen wird absichtlich verlangsamt.'), 'erzaehlen.lesson02'),
    tag(inp('q08', 'Schreibe richtig: <i>beim warten lese ich gern.</i>', ['Beim Warten lese ich gern.'], 'Satzanfang groß; „beim“ macht „Warten“ zum Nomen.', null, 'strict'), 'rechtschreibung.lesson01'),
    tag(mc('q09', 'Was gehört <b>nicht</b> in eine Nachricht?', ['„Ich finde das total ungerecht!“', 'Am Montag öffnete das Hallenbad.', 'Der Eintritt kostet 3 Euro.', 'Die Stadt baute zwei Jahre lang.'], 0, 'Eine Meinung gehört in einen Kommentar.'), 'medien.lesson01'),
    tag(mc('q10', 'Welcher Satz passt in eine Wegbeschreibung?', ['An der Kreuzung gehst du geradeaus bis zur Apotheke.', 'Der Weg ist irgendwie schön.', 'Ich bin gestern dort gewesen.', 'Geh einfach irgendwohin.'], 0, 'Genaue Ortsangaben im Präsens.'), 'schreiben.lesson01'),
    tag(mc('q11', 'Du sollst in einem langen Sachtext nur herausfinden, wann die erste Eisenbahn fuhr. Wie gehst du vor?', ['Ich suche den Text gezielt nach Jahreszahlen ab.', 'Ich lerne den Text auswendig.', 'Ich lese nur die Überschrift.', 'Ich schreibe den ganzen Text ab.'], 0, 'Suchendes Lesen: gezielt nach einer Information schauen.'), 'lesen.lesson01')
  ]);

  check('sprache', 'Abschlusscheck Sprache', 'Sprache', 'Wortarten, Wortbildung, Kasus, Satzglieder, Zeitformen, Satzgefüge (nur geschlossene Aufgaben)', [
    tag(mc('q01', 'Welche Wortart ist <b>zwischen</b>?', ['Präposition', 'Konjunktion', 'Adjektiv', 'Verb'], 0, 'zwischen zeigt ein Lageverhältnis.'), 'woerter.lesson01'),
    tag(mark('q02', 'Tippe die Konjunktion an.', 'Ich gehe mit, wenn du mich abholst.', [3], '„wenn“ leitet den Nebensatz ein.'), 'woerter.lesson01'),
    tag(mc('q03', '„Die Mütze <b>des Mädchens</b> ist rot.“ Welcher Fall?', ['Genitiv', 'Dativ', 'Nominativ', 'Akkusativ'], 0, 'Wessen Mütze? → Genitiv.'), 'saetze.lesson01'),
    tag(mc('q04', '„Wir helfen <b>den Nachbarn</b> beim Umzug.“ Welcher Fall?', ['Dativ', 'Akkusativ', 'Nominativ', 'Genitiv'], 0, 'helfen → Wem? → den Nachbarn (Dativ Plural).'), 'saetze.lesson01'),
    tag(mark('q05', 'Tippe alle Wörter des <b>Akkusativobjekts</b> an.', 'Am Wochenende baut Opa ein Vogelhaus.', [4, 5], 'Wen oder was baut Opa? → ein Vogelhaus.'), 'saetze.lesson02'),
    tag(mc('q06', 'Wie viele Satzglieder hat: „Nach der Schule besucht Kemal seine Tante.“?', ['4', '3', '5', '7'], 0, 'Nach der Schule | besucht | Kemal | seine Tante.'), 'saetze.lesson02'),
    tag(inp('q07', 'Wie heißt das Partizip II von <b>bringen</b>?', ['gebracht'], 'bringen – brachte – gebracht.', null, 'strict'), 'verben.lesson01'),
    tag(mc('q08', 'Welcher Satz steht im <b>Plusquamperfekt</b>?', ['Wir waren schon angekommen.', 'Wir sind angekommen.', 'Wir kamen an.', 'Wir werden ankommen.'], 0, 'war + Partizip II.'), 'verben.lesson02'),
    tag(mc('q09', 'Wie heißt das Grundwort in <b>Sonnenblume</b>?', ['Blume', 'Sonne', 'Sonnen', 'Sonnenblume'], 0, 'Das Grundwort steht hinten: die Blume.'), 'woerter.lesson02'),
    tag(mc('q10', 'Welcher Satz ist ein Satzgefüge (Haupt- + Nebensatz)?', ['Ich weiß nicht, ob er kommt.', 'Er kommt, und ich gehe.', 'Kommt er?', 'Er kommt heute.'], 0, '„ob er kommt“: Verb am Ende → Nebensatz.'), 'satzbau.lesson01')
  ]);

  check('rechtschreibung', 'Abschlusscheck Rechtschreibung', 'Rechtschreibung', 's-Laute, das/dass, Groß- und Kleinschreibung, Komma im Satzgefüge (nur geschlossene Aufgaben)', [
    tag(inp('q01', 'Schreibe den fehlenden Buchstaben: „Er wei_, wo es langgeht.“', ['ß'], 'Doppellaut ei → ß: weiß.', null, 'strict'), 'rechtschreibung.lesson02'),
    tag(inp('q02', 'Ergänze „ss“ oder „ß“: das Schlo_ (kurzes o)', ['ss'], 'Kurzer Vokal → ss: Schloss.', null, 'strict'), 'rechtschreibung.lesson02'),
    tag(mc('q03', 'Welches Wort ist richtig geschrieben?', ['gießen', 'giessen', 'gisen', 'gießsen'], 0, 'Langes ie → ß: gießen.'), 'rechtschreibung.lesson02'),
    tag(mc('q04', 'Ergänze: „Ich glaube, ___ es morgen regnet.“', ['dass', 'das'], 0, 'Konjunktion → dass.'), 'rechtschreibung.lesson02'),
    tag(mc('q05', 'Ergänze: „Das Fahrrad, ___ im Keller steht, ist kaputt.“', ['das', 'dass'], 0, '„welches im Keller steht“ → das.'), 'rechtschreibung.lesson02'),
    tag(mark('q06', 'Tippe alle Wörter an, die man großschreiben muss.', 'im sommer gehen wir oft zum baden an den see.', [0, 1, 6, 9], 'Im (Satzanfang), Sommer, Baden (nach „zum“), See.'), 'rechtschreibung.lesson01'),
    tag(inp('q07', 'Schreibe richtig: <i>wir haben etwas spannendes erlebt.</i>', ['Wir haben etwas Spannendes erlebt.'], '„etwas“ macht „Spannendes“ zum Nomen.', null, 'strict'), 'rechtschreibung.lesson01'),
    tag(mc('q08', 'Schreibt man „Wal_“ (viele Bäume) mit d oder t?', ['mit d, denn: die Wälder', 'mit t, denn man hört t', 'mit dt', 'mit tt'], 0, 'Verlängern: Wälder → Wald.'), 'rechtschreibung.lesson02'),
    tag(mc('q09', 'Warum schreibt man <b>Häuser</b> mit „äu“?', ['Es kommt von „Haus“.', 'Weil es ein Nomen ist.', 'Weil man „eu“ hört.', 'Weil es lang ist.'], 0, 'Ableiten: Häuser ← Haus.'), 'rechtschreibung.lesson02'),
    tag(inp('q10', 'Schreibe mit Komma ab: „Wir spielten draußen bis es dunkel wurde.“', ['Wir spielten draußen, bis es dunkel wurde.'], 'Komma vor dem Nebensatz mit „bis“.', null, 'strict'), 'satzbau.lesson01')
  ]);

  var falke = '<p class="ex small">„Der Wanderfalke ist der schnellste Vogel der Welt. Im Sturzflug erreicht er über 300 Kilometer pro Stunde. Früher war er in Deutschland fast ausgestorben, weil Pflanzengifte seine Eierschalen dünn und zerbrechlich machten. Seit diese Gifte verboten sind, gibt es wieder mehr Wanderfalken. Heute brüten manche sogar an Kirchtürmen mitten in der Stadt.“</p>';
  check('lesen-texte', 'Abschlusscheck Lesen und Texte', 'Lesen und Texte', 'Hauptaussage, Belege, Textsorten, Erzählperspektive, Sprachbilder, Reimschema (Leseverstehen nur mit geschlossenen Aufgaben; Schreiben wird hier nicht geprüft)', [
    tag(mc('q01', falke + 'Was ist die Hauptaussage?', ['Der Wanderfalke ist sehr schnell und hat sich nach dem Verbot von Giften wieder erholt.', 'Falken brüten an Kirchen.', 'Pflanzengifte sind gefährlich.', 'Vögel fliegen schnell.'], 0, 'Die Hauptaussage verbindet Geschwindigkeit und Erholung des Bestands.'), 'lesen.lesson02'),
    tag(mc('q02', falke + 'Welcher Satz <b>belegt</b>, dass Menschen dem Falken geholfen haben?', ['Seit diese Gifte verboten sind, gibt es wieder mehr Wanderfalken.', 'Der Wanderfalke ist der schnellste Vogel der Welt.', 'Im Sturzflug erreicht er über 300 Kilometer pro Stunde.', 'Heute brüten manche sogar an Kirchtürmen.'], 0, 'Das Verbot der Gifte ist eine Maßnahme von Menschen.'), 'lesen.lesson02'),
    tag(inp('q03', falke + 'Wo brüten manche Wanderfalken heute?', ['an Kirchtürmen', 'Kirchtürmen', 'an Kirchtürmen mitten in der Stadt', 'Kirchtürme', 'in der Stadt an Kirchtürmen'], 'Letzter Satz: an Kirchtürmen mitten in der Stadt.'), 'lesen.lesson01'),
    tag(mc('q04', '„Es war einmal ein Schneider, der hatte sieben Söhne.“ Welche Märchenmerkmale stecken darin?', ['typischer Anfang und magische Zahl', 'Zauberwesen und Lehre', 'bestimmter Ort und Datum', 'Reim und Strophe'], 0, '„Es war einmal“ + die Zahl 7.'), 'maerchen.lesson01'),
    tag(mc('q05', 'Ein überheblicher Hase macht während eines Wettlaufs ein Nickerchen, und die Schildkröte gewinnt. Welche Lehre passt?', ['Wer sich zu sicher ist, kann verlieren – Ausdauer zahlt sich aus.', 'Hasen schlafen gern.', 'Schildkröten sind schneller als Hasen.', 'Wettläufe sind gefährlich.'], 0, 'Die Lehre bezieht sich auf das Verhalten, nicht auf die Tiere.'), 'maerchen.lesson02'),
    tag(mc('q06', 'Reimwörter am Versende: Kind – Haus – Wind – Maus. Welches Reimschema?', ['abab', 'aabb', 'abba', 'abcd'], 0, 'Kind/Wind = a, Haus/Maus = b.'), 'gedichte.lesson01'),
    tag(mc('q07', '„Mein Herz pochte, als ich den Brief öffnete.“ Wer erzählt?', ['ein Ich-Erzähler', 'ein Er-/Sie-Erzähler', 'ein Brief', 'niemand'], 0, '„ich“ → Ich-Erzähler.'), 'erzaehlen.lesson02'),
    tag(mc('q08', '„Der Bach plaudert über die Steine.“ Welches Sprachbild?', ['Personifikation', 'Vergleich', 'Metapher', 'Reim'], 0, 'Plaudern ist menschlich.'), 'gedichte.lesson02'),
    tag(mc('q09', 'Was gehört in den <b>Schluss</b> einer Erzählung?', ['Der Konflikt wird gelöst, und die Geschichte wird abgerundet.', 'Die Figuren werden zum ersten Mal vorgestellt.', 'Die spannendste Stelle beginnt.', 'Eine Materialliste.'], 0, 'Im Schluss wird das Problem aufgelöst.'), 'erzaehlen.lesson01'),
    tag(mc('q10', 'Ein Plakat ruft: „Kommt alle zum Spendenlauf am Freitag!“ Welche Absicht hat der Text?', ['zu etwas auffordern', 'unterhalten', 'eine Geschichte erzählen', 'etwas sachlich beschreiben'], 0, 'Appellierende Texte fordern zu etwas auf.'), 'lesen.lesson02')
  ]);

  check('kommunikation-medien', 'Abschlusscheck Kommunikation und Medien', 'Kommunikation und Medien', 'Gesprächsregeln, Ich-Botschaften, Information/Meinung, Quellenprüfung, Regeln für digitale Kommunikation (nur geschlossene Aufgaben; mündliches Sprechen wird hier nicht geprüft)', [
    tag(mc('q01', 'Welcher Satz ist eine Ich-Botschaft?', ['Ich bin enttäuscht, weil wir uns nicht an die Abmachung gehalten haben.', 'Ihr haltet euch nie an Abmachungen!', 'Du bist unzuverlässig.', 'Typisch du.'], 0, 'Eigenes Gefühl + Situation, ohne Vorwurf.'), 'argumentieren.lesson02'),
    tag(mc('q02', 'In einer Diskussion widerspricht dir jemand. Was ist fair?', ['zuhören und nachfragen, warum er das so sieht', 'lauter werden', 'das Thema wechseln', 'ihn auslachen'], 0, 'Nachfragen hilft, den anderen zu verstehen.'), 'argumentieren.lesson02'),
    tag(mc('q03', 'Was bedeutet es, eine Information zu überprüfen?', ['sie mit anderen verlässlichen Quellen vergleichen', 'sie möglichst schnell teilen', 'sie auswendig lernen', 'sie in Großbuchstaben schreiben'], 0, 'Vergleichen ist der wichtigste Prüfschritt.'), 'medien.lesson02'),
    tag(mc('q04', 'Eine Seite verspricht: „Mit diesem Trick wirst du in 3 Tagen ein Mathegenie!“ Was solltest du denken?', ['Vorsicht: übertriebenes Versprechen, vermutlich Werbung oder Lockangebot', 'Das stimmt sicher.', 'Das muss ich sofort teilen.', 'Das steht im Internet, also ist es wahr.'], 0, 'Übertreibungen sind ein Warnzeichen.'), 'medien.lesson02'),
    tag(mc('q05', 'Was gehört in eine höfliche E-Mail an eine Lehrerin?', ['eine Anrede wie „Sehr geehrte Frau Kaya“ und ein Gruß am Ende', 'nur Emojis', 'Großbuchstaben, damit sie es sieht', 'kein Betreff'], 0, 'Höfliche Anrede, Betreff und Gruß gehören dazu.'), 'medien.lesson02'),
    tag(mc('q06', '„Gestern Abend brach in einer Lagerhalle in Lindenau ein Feuer aus.“ Was beantwortet die Frage <b>Wo?</b>', ['in einer Lagerhalle in Lindenau', 'Gestern Abend', 'ein Feuer', 'brach aus'], 0, 'Ortsangabe → Wo?'), 'medien.lesson01'),
    tag(mc('q07', 'Woran erkennst du, dass ein Gespräch gelungen ist?', ['Alle konnten ihre Meinung sagen, und es gibt ein gemeinsames Ergebnis.', 'Einer hat am längsten geredet.', 'Es war sehr laut.', 'Niemand hat nachgefragt.'], 0, 'Gelungen = verstanden + Ergebnis.'), 'argumentieren.lesson02'),
    tag(mc('q08', 'Du möchtest ein Video von deiner Klasse posten. Was musst du vorher tun?', ['alle Gefilmten um Erlaubnis fragen', 'nichts', 'das Video verlängern', 'Musik hinzufügen'], 0, 'Jeder hat ein Recht am eigenen Bild.'), 'medien.lesson02'),
    tag(mc('q09', 'Was ist ein <b>Kommentar</b> in der Zeitung?', ['ein Text, in dem jemand seine Meinung zu einem Thema begründet', 'eine Werbeanzeige', 'eine Wettervorhersage', 'ein Inhaltsverzeichnis'], 0, 'Kommentare enthalten begründete Meinungen.'), 'medien.lesson01'),
    tag(mc('q10', 'Welche Suchbegriffe passen zum Thema „Plastikmüll im Meer“?', ['Plastikmüll Meer Folgen', 'Meer', 'Was ist los?', 'Plastik kaufen'], 0, 'Wenige, genaue Schlüsselwörter.'), 'medien.lesson02')
  ]);
})(window.DK6Data);
