/* Lesetexte (eigene Texte, für diese App geschrieben). Orte und Personen sind erfunden. */
(function (D) {
  'use strict';
  var mc = D.mc, inp = D.inp, mat = D.mat;
  var NS = D.NS + '.texte.';
  function text(t) {
    t.id = NS + t.key;
    t.questions = D.bank(t.id, t.questions, t.skill);
    D.texts.push(t);
  }

  text({
    key: 'text01', title: 'Wie Igel durch den Winter kommen', type: 'Sachtext', skill: D.NS + '.lesen.lesson02',
    paragraphs: [
      'Wenn im Herbst die Tage kürzer werden, beginnt für Igel eine wichtige Zeit. Sie müssen sich auf den Winter vorbereiten. In der kalten Jahreszeit finden sie kaum noch Käfer, Würmer oder Schnecken, die sie sonst fressen. Deshalb halten Igel einen Winterschlaf.',
      'Bis in den November hinein fressen sich die Tiere ein Fettpolster an. Ein junger Igel sollte vor dem Winter mindestens 500 Gramm wiegen, damit er gut durch die kalte Zeit kommt. Wer zu leicht ist, hat schlechtere Chancen. Gleichzeitig sucht sich der Igel ein geschütztes Versteck, zum Beispiel unter einem Laubhaufen, in einer dichten Hecke oder in einem Haufen aus Ästen. Dort baut er ein Nest aus trockenen Blättern.',
      'Im Winterschlaf verändert sich der Körper des Igels stark. Sein Herz schlägt nur noch wenige Male in der Minute, und er atmet sehr langsam. Seine Körpertemperatur sinkt auf wenige Grad über null. So verbraucht er viel weniger Energie. Trotzdem verliert er in den Monaten bis zum Frühjahr einen großen Teil seines Gewichts.',
      'Menschen können Igeln helfen, ohne sie anzufassen. Wer im Garten eine wilde Ecke mit Laub und Ästen liegen lässt, schenkt ihnen einen Platz zum Überwintern. Gefährlich sind dagegen Laubbläser und Mähroboter. Findet man im Winter einen Igel, der tagsüber umherläuft, sollte man eine Igelstation oder eine Tierarztpraxis um Rat fragen.'
    ],
    questions: [
      mc('q01', 'Was ist die Hauptaussage des Textes?', ['Igel bereiten sich im Herbst vor und überstehen den Winter im Winterschlaf; Menschen können ihnen helfen.', 'Igel fressen Käfer und Schnecken.', 'Laubbläser sind laut.', 'Igel sollte man im Winter mit nach Hause nehmen.'], 0,
        'Die Hauptaussage umfasst alle Absätze: Vorbereitung, Winterschlaf und Hilfe durch Menschen.'),
      mc('q02', 'Warum halten Igel einen Winterschlaf?', ['Weil sie im Winter kaum Nahrung finden.', 'Weil sie sich vor Menschen verstecken.', 'Weil ihnen das Laub gefällt.', 'Weil sie im Winter wachsen.'], 0,
        'Absatz 1: Im Winter finden sie kaum Käfer, Würmer oder Schnecken – „Deshalb halten Igel einen Winterschlaf.“'),
      mc('q03', 'Welcher Satz <b>belegt</b>, dass Igel im Winterschlaf Energie sparen?', ['So verbraucht er viel weniger Energie.', 'Bis in den November hinein fressen sich die Tiere ein Fettpolster an.', 'Dort baut er ein Nest aus trockenen Blättern.', 'Wer zu leicht ist, hat schlechtere Chancen.'], 0,
        'Nur dieser Satz spricht direkt vom Energieverbrauch (Absatz 3).'),
      mat('q04', 'Ordne jedem Absatz eine passende Überschrift zu.', [['Absatz 1', 'Warum Igel Winterschlaf halten'], ['Absatz 2', 'Vorbereitung auf den Winter'], ['Absatz 3', 'Der Körper im Winterschlaf'], ['Absatz 4', 'Wie Menschen helfen können']],
        'Absatz-Überschriften sind eine gute Methode, um einen Text zu gliedern.'),
      inp('q05', 'Welches Gerät nennt der Text als gefährlich für Igel? Schreibe eines.', ['Laubbläser', 'Mähroboter', 'der Laubbläser', 'der Mähroboter', 'Laubbläser und Mähroboter', 'Mähroboter und Laubbläser'],
        'Absatz 4 nennt <b>Laubbläser</b> und <b>Mähroboter</b>.')
    ]
  });

  text({
    key: 'text02', title: 'Der Zettel im Spind', type: 'Erzählung', skill: D.NS + '.erzaehlen.lesson02',
    paragraphs: [
      'Als ich am Mittwochmorgen meinen Spind öffnete, fiel mir ein gefalteter Zettel entgegen. Mit roter Tinte stand darauf nur ein Satz: „Heute um vier am alten Bootshaus.“ Keine Unterschrift, kein Name. Mein Magen zog sich zusammen.',
      'In der Mathestunde konnte ich mich kaum konzentrieren. Immer wieder schaute ich zu Jannik hinüber, der zwei Reihen vor mir saß. Er hatte mich in den letzten Tagen oft angeschaut und dann schnell weggesehen. Steckte er dahinter? Oder wollte mir jemand einen Streich spielen?',
      'Nach der Schule radelte ich trotzdem zum See. Das alte Bootshaus lag still da, die Fenster waren blind vor Staub. Noch ahnte ich nicht, dass mich dort etwas ganz anderes erwartete, als ich befürchtet hatte. Langsam, ganz langsam schob ich die knarrende Tür auf.',
      '„Überraschung!“, riefen fünf Stimmen gleichzeitig. Vor mir standen Jannik, Mira und drei andere aus meiner Klasse. Sie hielten ein schiefes Plakat hoch: „Willkommen in der Ruder-AG!“ Jannik grinste verlegen. „Wir wollten dich schon lange fragen, ob du mitmachst. Du hast doch erzählt, dass du früher gerudert hast.“',
      'Ich musste lachen, so erleichtert war ich. Seit meinem Umzug vor drei Monaten hatte ich mich in der neuen Stadt oft allein gefühlt. An diesem Nachmittag saß ich zum ersten Mal wieder in einem Boot – und zum ersten Mal fühlte sich die neue Stadt ein bisschen wie Zuhause an.'
    ],
    questions: [
      mc('q01', 'Wer erzählt die Geschichte?', ['eine Ich-Erzählerin bzw. ein Ich-Erzähler', 'ein Er-/Sie-Erzähler', 'Jannik', 'die Lehrerin'], 0,
        'Die Hauptfigur erzählt selbst: „Als ich am Mittwochmorgen meinen Spind öffnete …“'),
      mc('q02', 'Was ist der Konflikt zu Beginn?', ['Die Hauptfigur findet einen geheimnisvollen Zettel und weiß nicht, von wem er ist.', 'Die Hauptfigur hat die Mathehausaufgaben vergessen.', 'Das Bootshaus ist abgeschlossen.', 'Jannik ist krank.'], 0,
        'Der unbekannte Absender sorgt für Unsicherheit und Spannung.'),
      mc('q03', 'Welcher Satz ist eine <b>Vorausdeutung</b>?', ['Noch ahnte ich nicht, dass mich dort etwas ganz anderes erwartete, als ich befürchtet hatte.', 'Nach der Schule radelte ich trotzdem zum See.', 'Mein Magen zog sich zusammen.', 'Jannik grinste verlegen.'], 0,
        'Mit „Noch ahnte ich nicht …“ wird etwas angekündigt, ohne es zu verraten.'),
      mc('q04', 'Warum ist die Hauptfigur am Ende so erleichtert?', ['Statt eines Streichs wartet eine freundliche Einladung, und sie fühlt sich weniger allein.', 'Weil die Mathestunde vorbei ist.', 'Weil das Bootshaus renoviert wurde.', 'Weil Jannik umzieht.'], 0,
        'Die Angst vor einem Streich war unbegründet. Die Einladung hilft gegen das Alleinsein.'),
      mc('q05', 'Welcher Satz <b>belegt</b>, dass die Hauptfigur neu in der Stadt ist?', ['Seit meinem Umzug vor drei Monaten hatte ich mich in der neuen Stadt oft allein gefühlt.', 'Das alte Bootshaus lag still da.', 'Er hatte mich in den letzten Tagen oft angeschaut.', 'Ich musste lachen, so erleichtert war ich.'], 0,
        'Das Wort „Umzug“ zeigt, dass sie neu ist (Absatz 5).')
    ]
  });

  text({
    key: 'text03', title: 'Die Müllerstochter und der gläserne Brunnen', type: 'Märchen', skill: D.NS + '.maerchen.lesson01',
    paragraphs: [
      'Es war einmal ein armer Müller, der hatte drei Töchter. Die beiden älteren waren stolz und dachten nur an schöne Kleider. Die jüngste aber, Marie, war fleißig und hatte ein gutes Herz.',
      'Eines Winters wurde der Müller krank, und kein Arzt konnte ihm helfen. Da hörte Marie von einem gläsernen Brunnen tief im Wald. Wer aus ihm Wasser schöpfte, so hieß es, könne jede Krankheit heilen. Die älteren Schwestern lachten nur. Marie aber nahm einen Krug und machte sich auf den Weg.',
      'Am ersten Tag traf sie einen alten Mann, der vor Kälte zitterte. Marie gab ihm ihren Mantel. Am zweiten Tag sah sie einen Fuchs, dessen Pfote in einer Falle steckte. Vorsichtig befreite sie ihn. Am dritten Tag teilte sie ihr letztes Stück Brot mit einer hungrigen Krähe.',
      'Endlich erreichte sie den gläsernen Brunnen. Doch davor saß ein Riese, der sprach mit dröhnender Stimme: „Nur wer mir drei Fragen beantwortet, darf schöpfen.“ Marie erschrak. Da flatterte die Krähe heran und flüsterte ihr die erste Antwort zu. Der Fuchs kam und verriet ihr die zweite. Und die dritte Antwort kannte der alte Mann, der plötzlich neben ihr stand und gar nicht mehr fror.',
      'Der Riese gab den Weg frei. Marie füllte ihren Krug mit dem klaren Wasser und eilte nach Hause. Kaum hatte der Müller getrunken, wurde er gesund. Die stolzen Schwestern aber schämten sich und lernten, dass ein gutes Herz mehr wert ist als jedes Kleid. Und wenn sie nicht gestorben sind, dann leben sie noch heute.'
    ],
    questions: [
      mat('q01', 'Ordne dem Märchenmerkmal die passende Textstelle zu.', [['typischer Anfang', 'Es war einmal ein armer Müller …'], ['magische Zahl', 'drei Töchter, drei Tage, drei Fragen'], ['Zauberwesen', 'Ein Riese bewacht den Brunnen.'], ['typischer Schluss', 'Und wenn sie nicht gestorben sind …']],
        'Das Märchen enthält viele typische Merkmale.'),
      mc('q02', 'Welche Eigenschaft zeigt Marie auf ihrem Weg besonders?', ['Hilfsbereitschaft', 'Stolz', 'Faulheit', 'Neid'], 0,
        'Sie gibt ihren Mantel, befreit den Fuchs und teilt ihr Brot.'),
      mc('q03', 'Welcher Satz <b>belegt</b>, dass Maries Hilfsbereitschaft belohnt wird?', ['Da flatterte die Krähe heran und flüsterte ihr die erste Antwort zu.', 'Die beiden älteren waren stolz und dachten nur an schöne Kleider.', 'Eines Winters wurde der Müller krank.', 'Marie erschrak.'], 0,
        'Die Krähe, der Marie geholfen hat, hilft ihr nun selbst.'),
      mc('q04', 'Welche Lehre steckt im Märchen?', ['Ein gutes Herz ist mehr wert als schöne Kleider.', 'Man sollte nie in den Wald gehen.', 'Riesen sind immer gefährlich.', 'Brunnen sind aus Glas.'], 0,
        'Das steht fast wörtlich im letzten Absatz.'),
      inp('q05', 'Wie vielen Lebewesen hilft Marie auf dem Weg zum Brunnen? Schreibe die Zahl.', ['3', 'drei'],
        'Dem alten Mann, dem Fuchs und der Krähe: <b>drei</b> – eine magische Zahl.')
    ]
  });

  text({
    key: 'text04', title: 'Der Pfau und der Spatz', type: 'Fabel', skill: D.NS + '.maerchen.lesson02',
    paragraphs: [
      'Ein Pfau stolzierte über den Hof und schlug sein prächtiges Rad. „Seht nur her!“, rief er. „Kein Vogel ist so schön wie ich.“ Die Hühner nickten, und die Gänse schnatterten bewundernd. Dabei drehte er sich nach links und nach rechts, damit auch wirklich jeder seine schillernden Federn bewundern konnte. Jeden Morgen ging das so, und jeden Morgen wurde der Pfau ein wenig eitler.',
      'Nur ein kleiner Spatz, der auf dem Zaun saß, piepste: „Schön bist du, das stimmt. Aber kannst du auch fliegen?“ Der Pfau lachte laut. „Wozu fliegen? Wer so aussieht wie ich, muss nirgendwohin. Die anderen kommen zu mir.“ Der Spatz zuckte nur mit den Flügeln, sagte „Ich meine ja nur“ und hüpfte auf den nächsten Pfosten.',
      'Da strich plötzlich der Schatten eines Habichts über den Hof. Die Hühner flatterten in den Stall, der Spatz schoss blitzschnell in die dichte Hecke. Der Pfau aber versuchte schwerfällig, sein langes Rad zusammenzufalten, und stolperte über seine eigenen Federn. Sein Herz raste, doch seine Beine trugen ihn kaum.',
      'Zum Glück war der Bauer in der Nähe und verscheuchte den Habicht mit lautem Rufen. Zitternd stand der Pfau in der Ecke, die schönen Federn zerzaust. Der Spatz hüpfte aus der Hecke, legte den Kopf schief und sagte: „Schöne Federn sind ein Geschenk. Aber wenn es darauf ankommt, hilft dir nicht, wie du aussiehst, sondern was du kannst.“'
    ],
    questions: [
      mc('q01', 'Welche Eigenschaft hat der Pfau zu Beginn?', ['eitel und eingebildet', 'ängstlich und schüchtern', 'hilfsbereit', 'listig'], 0,
        'Er prahlt mit seiner Schönheit: „Kein Vogel ist so schön wie ich.“'),
      mc('q02', 'Wie ist die Fabel aufgebaut?', ['Ausgangslage – Rede und Gegenrede – Gefahr als Wendung – Lehre', 'Einleitung – Zutaten – Zubereitung', 'Schlagzeile – Vorspann – Bericht', 'Strophe – Refrain – Strophe'], 0,
        'Die Gefahr durch den Habicht ist die überraschende Wendung.'),
      mc('q03', 'Welcher Satz <b>belegt</b>, dass der Pfau sich überschätzt?', ['„Wozu fliegen? Wer so aussieht wie ich, muss nirgendwohin.“', 'Die Hühner flatterten in den Stall.', 'Der Spatz hüpfte aus der Hecke.', 'Zum Glück war der Bauer in der Nähe.'], 0,
        'Der Pfau hält Fliegen für überflüssig – ein Irrtum, wie sich zeigt.'),
      mc('q04', 'Welche Lehre passt?', ['Nicht das Aussehen zählt, sondern was man kann.', 'Habichte sind gefährlich.', 'Spatzen sind die schnellsten Vögel.', 'Bauern beschützen alle Tiere.'], 0,
        'Der Spatz spricht die Lehre am Ende selbst aus.'),
      inp('q05', 'Welches Tier bedroht die Vögel auf dem Hof?', ['Habicht', 'der Habicht', 'ein Habicht'],
        'Es ist ein <b>Habicht</b> (Absatz 3).')
    ]
  });

  text({
    key: 'text05', title: 'Der Klingende Stein von Erlenbach', type: 'Sage', skill: D.NS + '.maerchen.lesson02',
    note: 'Erlenbach, die Erle und der Klingende Stein sind für diese App erfunden.',
    paragraphs: [
      'Am Ufer der Erle, kurz vor dem Dorf Erlenbach, liegt ein großer grauer Felsen. Die Leute nennen ihn den Klingenden Stein. Wer mit der flachen Hand dagegen schlägt, hört angeblich einen tiefen Ton, wie von einer fernen Glocke. Über die Herkunft des Namens erzählt man sich folgende Sage.',
      'Vor vielen hundert Jahren besaß Erlenbach eine kleine Kirche mit einer wertvollen Bronzeglocke. Eines Nachts kamen Räuber über den Fluss. Sie holten die Glocke vom Turm, luden sie auf einen Karren und wollten damit über die Brücke fliehen. Doch mitten auf der Brücke wurde der Karren immer schwerer und schwerer. Die Räuber fluchten und trieben die Pferde an, aber die Räder bewegten sich keinen Fingerbreit mehr.',
      'Da riss ein Seil, und die Glocke rollte mit einem gewaltigen Dröhnen in die Erle. Das Wasser schäumte auf, und an der Stelle, wo die Glocke versunken war, ragte am nächsten Morgen ein grauer Felsen aus dem Fluss. Die Räuber flohen voller Angst und wurden nie wieder gesehen.',
      'Die Menschen in Erlenbach glauben, dass die Glocke noch heute im Stein steckt. Darum klinge er, wenn man ihn berührt. Tatsächlich kann man im Turm der Dorfkirche eine alte, leere Glockenhalterung sehen. Ob die Glocke aber wirklich gestohlen oder einfach eingeschmolzen wurde, weiß heute niemand mehr genau.'
    ],
    questions: [
      mc('q01', 'Zu welcher Textsorte gehört der Text?', ['Sage', 'Fabel', 'Märchen', 'Bericht'], 0,
        'Bestimmter Ort, Erklärung eines Namens, übernatürliches Ereignis, möglicher wahrer Kern → Sage.'),
      mc('q02', 'Was erklärt die Sage?', ['woher der Felsen den Namen „Klingender Stein“ hat', 'wie man eine Glocke gießt', 'warum Räuber Pferde haben', 'wie lang die Erle ist'], 0,
        'Der erste Absatz kündigt es an: „Über die Herkunft des Namens erzählt man sich …“'),
      mc('q03', 'Welcher Satz zeigt den möglichen <b>wahren Kern</b> der Sage?', ['Tatsächlich kann man im Turm der Dorfkirche eine alte, leere Glockenhalterung sehen.', 'Die Räuber flohen voller Angst.', 'Das Wasser schäumte auf.', 'Doch mitten auf der Brücke wurde der Karren immer schwerer und schwerer.'], 0,
        'Die leere Halterung ist ein überprüfbarer Hinweis aus der Wirklichkeit.'),
      mc('q04', 'Welches Ereignis ist <b>übernatürlich</b>?', ['Der Karren wird auf der Brücke immer schwerer, bis er stehen bleibt.', 'Räuber kommen in der Nacht.', 'Ein Seil reißt.', 'Die Glocke hängt im Turm.'], 0,
        'Dass ein Karren von selbst immer schwerer wird, lässt sich nicht natürlich erklären.'),
      inp('q05', 'Wie heißt der Fluss in der Sage?', ['Erle', 'die Erle'],
        'Der Fluss heißt <b>Erle</b>.')
    ]
  });

  text({
    key: 'text06', title: 'Klasse 6c erntet erste Kartoffeln im Schulgarten', type: 'Zeitungsbericht', skill: D.NS + '.schreiben.lesson02',
    note: 'Ort, Schule und Klasse sind erfunden.',
    paragraphs: [
      'Lindenau. Am vergangenen Donnerstag hat die Klasse 6c der Gesamtschule am Lindenpark ihre erste Ernte im neuen Schulgarten eingebracht. Rund 25 Kilogramm Kartoffeln holten die 27 Schülerinnen und Schüler aus der Erde.',
      'Der Garten war im März auf einer ungenutzten Rasenfläche hinter der Turnhalle entstanden. Die Klasse hatte gemeinsam mit ihrer Biologielehrerin Beete angelegt, einen Komposthaufen gebaut und eine Regentonne aufgestellt. Das Geld für Werkzeug und Saatgut stammte aus einem Kuchenverkauf beim Schulfest.',
      'Jede Woche übernahm eine andere Gruppe das Gießen und das Unkrautjäten. In den Sommerferien kümmerten sich Familien aus der Nachbarschaft um die Pflanzen. Neben Kartoffeln wachsen inzwischen auch Bohnen, Zucchini und Kräuter. Ganz ohne Probleme lief das Projekt allerdings nicht: Im Juni fraßen Schnecken einen Teil der Salatpflanzen, und nach einem Gewitter musste ein umgeknickter Zaun repariert werden.',
      'Besonders das Ernten machte den Kindern Spaß, weil niemand vorher wusste, wie viele Kartoffeln unter einer Pflanze steckten. Die Biologielehrerin betonte, dass die Klasse im Garten viel über Pflanzen, Boden und Wetter gelernt habe.',
      'Die Kartoffeln werden am kommenden Montag in der Schulmensa verarbeitet. Es soll Kartoffelsuppe für alle sechsten Klassen geben. Die Schulleitung kündigte an, den Garten im nächsten Jahr zu vergrößern. Dann sollen auch die fünften Klassen eigene Beete bekommen.'
    ],
    questions: [
      mat('q01', 'Ordne den W-Fragen die Informationen aus dem Bericht zu.', [['Wer?', 'die Klasse 6c'], ['Wann?', 'am vergangenen Donnerstag'], ['Wo?', 'im Schulgarten hinter der Turnhalle'], ['Was?', 'Sie ernteten rund 25 kg Kartoffeln.']],
        'Ein Bericht beantwortet die W-Fragen gleich am Anfang.'),
      mc('q02', 'Woher kam das Geld für Werkzeug und Saatgut?', ['aus einem Kuchenverkauf beim Schulfest', 'von der Stadt', 'von der Biologielehrerin', 'aus dem Verkauf der Kartoffeln'], 0,
        'Absatz 2, letzter Satz.'),
      mc('q03', 'Welcher Satz <b>belegt</b>, dass der Garten weiter wachsen soll?', ['Die Schulleitung kündigte an, den Garten im nächsten Jahr zu vergrößern.', 'Es soll Kartoffelsuppe für alle sechsten Klassen geben.', 'Jede Woche übernahm eine andere Gruppe das Gießen.', 'Der Garten war im März entstanden.'], 0,
        'Nur dieser Satz spricht über die Zukunft des Gartens.'),
      mc('q04', 'Was ist typisch für diesen Text?', ['Er informiert sachlich, ohne eigene Meinung der Schreibenden.', 'Er will zum Kauf von Kartoffeln überreden.', 'Er erzählt spannend mit wörtlicher Rede.', 'Er reimt sich.'], 0,
        'Ein Bericht ist sachlich und beantwortet W-Fragen.'),
      inp('q05', 'Wer kümmerte sich in den Sommerferien um die Pflanzen?', ['Familien aus der Nachbarschaft', 'Familien', 'die Familien aus der Nachbarschaft', 'Nachbarn', 'die Nachbarn', 'Familien aus der Nachbarschaft.'],
        'Absatz 3: <b>Familien aus der Nachbarschaft</b>.')
    ]
  });

  text({
    key: 'text07', title: 'Handy in der Pause? Pro und Contra', type: 'Meinungstexte (Schülerzeitung)', skill: D.NS + '.argumentieren.lesson01',
    note: 'Die beiden Beiträge sind erfunden.',
    paragraphs: [
      'Soll das Handy in den Pausen erlaubt sein? Für die Schülerzeitung haben zwei Schüler aus den sechsten Klassen ihre Meinung aufgeschrieben.',
      '<b>Pro – Jonas, 6b:</b> Ich bin dafür, dass Handys in den Pausen erlaubt sind. Erstens lernen wir so, verantwortungsvoll mit unseren Geräten umzugehen, denn später verbietet uns das auch niemand. Zweitens können wir in der Pause wichtige Nachrichten lesen, zum Beispiel wenn die Eltern schreiben, dass das Training ausfällt. Drittens nutzen viele das Handy, um zusammen Musik zu hören oder Fotos vom Schulfest anzuschauen. Das verbindet. Wer das Handy im Unterricht benutzt, sollte natürlich trotzdem Ärger bekommen. Deshalb finde ich: Vertrauen ist besser als ein Verbot.',
      '<b>Contra – Selin, 6a:</b> Ich bin dagegen. Der wichtigste Grund ist, dass wir uns in der Pause bewegen und miteinander reden sollten. Seit an unserer Schule die handyfreie Pause gilt, wird auf dem Schulhof wieder Tischtennis gespielt und gelacht. Außerdem gibt es weniger Streit, weil heimlich gemachte Fotos nicht mehr herumgeschickt werden. Und wer seine Eltern dringend erreichen muss, kann das Telefon im Sekretariat benutzen. Darum sollte die Pause handyfrei bleiben.',
      '<b>Und ihr?</b> Die Schulkonferenz berät im nächsten Monat über die Pausenregeln. Schreibt der Redaktion, welche Argumente euch überzeugen, und werft eure Meinung in den Briefkasten vor dem Lehrerzimmer.'
    ],
    questions: [
      mc('q01', 'Was für Texte sind das?', ['Meinungstexte mit Argumenten dafür und dagegen', 'Märchen', 'Gebrauchsanweisungen', 'Gedichte'], 0,
        'Beide Beiträge äußern und begründen eine Meinung.'),
      mc('q02', 'Was nennt Selin als ihren <b>wichtigsten</b> Grund?', ['In der Pause soll man sich bewegen und miteinander reden.', 'Handys sind zu teuer.', 'Das Telefon im Sekretariat ist modern.', 'Fotos vom Schulfest sind langweilig.'], 0,
        '„Der wichtigste Grund ist, dass …“ – so kündigt Selin ihr Hauptargument an.'),
      mc('q03', 'Welche Stelle ist ein <b>Beispiel</b>, das Jonas’ Begründung stützt?', ['zum Beispiel wenn die Eltern schreiben, dass das Training ausfällt', 'Ich bin dafür, dass Handys in den Pausen erlaubt sind.', 'Das verbindet.', 'Vertrauen ist besser als ein Verbot.'], 0,
        'Das Beispiel macht die Begründung „wichtige Nachrichten lesen“ anschaulich.'),
      mc('q04', 'Welcher Satz antwortet direkt auf Jonas’ <b>zweites</b> Argument?', ['Wer seine Eltern dringend erreichen muss, kann das Telefon im Sekretariat benutzen.', 'Seit es die handyfreie Pause gibt, wird Tischtennis gespielt.', 'Es gibt weniger Streit wegen Fotos.', 'Ich bin dagegen.'], 0,
        'Jonas’ zweites Argument: Nachrichten der Eltern lesen. Selin entkräftet es mit dem Sekretariatstelefon.'),
      mc('q05', 'Wie gliedert Jonas seine Argumente?', ['mit „Erstens“, „Zweitens“, „Drittens“', 'mit Zwischenüberschriften', 'mit Reimen', 'gar nicht'], 0,
        'Ordnungswörter helfen, Argumente übersichtlich zu reihen.')
    ]
  });

  text({
    key: 'text08', title: 'Falschmeldungen erkennen', type: 'Sachtext (Medien)', skill: D.NS + '.medien.lesson02',
    paragraphs: [
      'Im Internet verbreiten sich Nachrichten in Sekunden. Nicht alle davon stimmen. Manche Meldungen sind aus Versehen falsch, andere werden absichtlich erfunden, um Menschen zu erschrecken, zu ärgern oder um mit vielen Klicks Geld zu verdienen. Solche absichtlich falschen Meldungen nennt man Falschmeldungen oder „Fake News“.',
      'Oft erkennt man Falschmeldungen an ihrer Sprache. Sie verwenden viele Ausrufezeichen, Großbuchstaben und starke Wörter wie „Schock“ oder „Skandal“. Häufig fordern sie dazu auf, die Nachricht sofort an alle weiterzuleiten. Seriöse Nachrichtenseiten schreiben dagegen sachlich und nennen, woher ihre Informationen stammen.',
      'Ein zweiter Hinweis ist der Absender. Steht im Impressum einer Seite, wer sie betreibt? Gibt es eine Autorin oder einen Autor? Ist ein Datum angegeben? Seriöse Medien nennen außerdem eine Redaktion, die man erreichen kann. Fehlen diese Angaben, ist Vorsicht geboten.',
      'Auch Bilder können täuschen. Ein Foto kann alt sein und aus einem ganz anderen Zusammenhang stammen. Manche Bilder werden mit Programmen verändert oder sogar vollständig künstlich erzeugt. Wer unsicher ist, kann mit einer Bildersuche prüfen, ob dasselbe Foto schon früher an anderer Stelle veröffentlicht wurde.',
      'Der wichtigste Tipp lautet deshalb: Vergleichen. Wenn eine überraschende Nachricht stimmt, berichten meist auch andere bekannte Medien darüber. Findet man die Meldung nirgendwo sonst, sollte man sie nicht weiterleiten. Im Zweifel hilft es, mit Eltern oder Lehrkräften darüber zu sprechen.'
    ],
    questions: [
      mc('q01', 'Was ist die Hauptaussage des Textes?', ['Der Text erklärt, woran man Falschmeldungen erkennt und wie man sich schützt.', 'Im Internet gibt es viele Bilder.', 'Seriöse Seiten haben ein Datum.', 'Man sollte nie Nachrichten lesen.'], 0,
        'Alle Absätze drehen sich um Merkmale von Falschmeldungen und den Schutz davor.'),
      mc('q02', 'Welchen Grund für erfundene Meldungen nennt der Text?', ['mit vielen Klicks Geld verdienen', 'Kindern beim Lernen helfen', 'Zeitungen billiger machen', 'Fotos aufbewahren'], 0,
        'Absatz 1 nennt: erschrecken, ärgern, mit Klicks Geld verdienen.'),
      mc('q03', 'Welcher Satz <b>belegt</b>, dass Bilder in die Irre führen können?', ['Ein Foto kann alt sein und aus einem ganz anderen Zusammenhang stammen.', 'Nicht alle davon stimmen.', 'Ist ein Datum angegeben?', 'Im Internet verbreiten sich Nachrichten in Sekunden.'], 0,
        'Absatz 4 erklärt, wie Bilder täuschen.'),
      mat('q04', 'Ordne den Warnhinweis dem passenden Prüfbereich zu.', [['viele Ausrufezeichen', 'Sprache'], ['fehlendes Impressum', 'Absender'], ['verändertes Foto', 'Bilder'], ['Meldung steht nur auf einer Seite', 'Vergleich mit anderen Medien']],
        'Der Text prüft vier Bereiche: Sprache, Absender, Bilder, Vergleich.'),
      inp('q05', 'Wie lautet der wichtigste Tipp des Textes? Schreibe ein Wort.', ['Vergleichen', 'vergleichen'],
        '„Der wichtigste Tipp lautet deshalb: <b>Vergleichen</b>.“')
    ]
  });
})(window.DK6Data);
