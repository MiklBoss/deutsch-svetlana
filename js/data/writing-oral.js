/* Schreibaufgaben, Sprechen und Zuhören. Alle Situationen sind erfunden.
 * Freie Texte werden NICHT automatisch bewertet: nur Selbstprüfung mit Kriterien. */
(function (D) {
  'use strict';
  var mc = D.mc;
  var NS = D.NS;

  // Kriterienraster (gleiche fünf Bereiche für alle Aufgaben, Prüffragen je Aufgabe)
  function w(o) { o.id = NS + '.schreiben.' + o.key; D.writing.push(o); }

  var bagSvg = '<svg class="pic" viewBox="0 0 320 200" role="img" aria-label="Zeichnung einer Sporttasche">' +
    '<rect x="40" y="60" width="240" height="110" rx="18" fill="#1e3a8a"/>' +
    '<rect x="40" y="95" width="240" height="10" fill="#fff"/><rect x="40" y="112" width="240" height="6" fill="#fff"/>' +
    '<path d="M110 60 C110 20 210 20 210 60" stroke="#111827" stroke-width="10" fill="none"/>' +
    '<line x1="60" y1="62" x2="260" y2="62" stroke="#9ca3af" stroke-width="4" stroke-dasharray="6 4"/>' +
    '<rect x="230" y="125" width="44" height="40" rx="6" fill="none" stroke="#9ca3af" stroke-width="3"/>' +
    '<path d="M232 135 h40 M232 145 h40 M232 155 h40 M242 127 v36 M252 127 v36 M262 127 v36" stroke="#9ca3af" stroke-width="1.5"/>' +
    '<line x1="80" y1="62" x2="80" y2="88" stroke="#6b7280" stroke-width="2"/><circle cx="80" cy="100" r="13" fill="#facc15"/>' +
    '<path d="M80 91 l3 6 6 1 -4.5 4 1 6 -5.5 -3 -5.5 3 1 -6 -4.5 -4 6 -1z" fill="#1e3a8a"/></svg>';

  var crit = function (inhalt, aufbau, verkn, sprache, rs) {
    return [
      { k: 'inhalt', label: 'Inhalt', q: inhalt },
      { k: 'aufbau', label: 'Aufbau und Reihenfolge', q: aufbau },
      { k: 'verknuepfung', label: 'Sätze verknüpfen', q: verkn },
      { k: 'sprache', label: 'Passende Sprache', q: sprache },
      { k: 'rechtschreibung', label: 'Rechtschreibung und Zeichen', q: rs }
    ];
  };

  w({ key: 'aufgabe01', title: 'Suchanzeige: verlorene Sporttasche', kind: 'Gegenstandsbeschreibung', skill: NS + '.schreiben.lesson01', minWords: 60,
    task: 'Nach dem Sportfest ist diese Sporttasche verschwunden. Schreibe eine Suchanzeige für das Schwarze Brett. Beschreibe die Tasche so genau, dass andere sie sofort erkennen.',
    picture: bagSvg,
    plan: ['Überschrift: „Sporttasche verloren!“', 'Gesamteindruck: Art, Farbe, Größe, Form', 'Einzelheiten von oben nach unten: Griff, Reißverschluss, Streifen, Seitentasche, Anhänger', 'Wo und wann verloren? Wo soll man sie abgeben? (erfundene Angaben, keine echten Daten)'],
    help: ['Die Tasche ist … und etwa … groß.', 'Oben befindet sich …', 'Auf der Vorderseite sieht man …', 'An der rechten Seite ist …', 'Wer die Tasche findet, gibt sie bitte im Sekretariat ab.'],
    criteria: crit('Habe ich mindestens fünf Merkmale genannt (Farbe, Form, Griff, Streifen, Seitentasche, Anhänger)?', 'Beginne ich mit dem Gesamteindruck und gehe dann geordnet zu den Einzelheiten?', 'Verwende ich Ortsangaben wie „oben“, „vorne“, „an der Seite“?', 'Schreibe ich sachlich im Präsens, mit genauen Adjektiven und Fachbegriffen?', 'Habe ich Nomen großgeschrieben und Sätze mit Punkt beendet?'),
    sample: 'Sporttasche verloren!\nIch habe beim Sportfest meine Sporttasche verloren. Sie ist dunkelblau, rechteckig und etwa 50 Zentimeter lang. Oben hat sie einen schwarzen Tragegriff und einen langen Reißverschluss. Über die Vorderseite laufen zwei weiße Querstreifen, ein breiter und ein schmaler. An der rechten Seite befindet sich eine graue Netztasche. Links hängt an einem kurzen Band ein runder gelber Anhänger mit einem blauen Stern. Wer die Tasche findet, gibt sie bitte im Sekretariat ab. Vielen Dank!'
  });

  w({ key: 'aufgabe02', title: 'Anleitung: Obstsalat zubereiten', kind: 'Vorgangsbeschreibung', skill: NS + '.schreiben.lesson01', minWords: 70,
    task: 'Deine Klasse plant ein gesundes Frühstück. Schreibe eine Anleitung, wie man einen Obstsalat für vier Personen zubereitet.',
    plan: ['Überschrift', 'Materialliste: Zutaten und Werkzeug', 'Schritte in der richtigen Reihenfolge', 'Tipp oder Schlusssatz'],
    help: ['Du brauchst: …', 'Zuerst wäschst du …', 'Danach schneidest du …', 'Anschließend …', 'Zum Schluss …', 'Tipp: …'],
    criteria: crit('Sind alle Zutaten und Werkzeuge genannt und alle Schritte vollständig?', 'Stehen die Schritte in der richtigen Reihenfolge?', 'Nutze ich verschiedene Verknüpfungswörter (zuerst, danach, anschließend, zum Schluss)?', 'Schreibe ich im Präsens und in einer einheitlichen Anrede (du oder man)?', 'Habe ich Kommas bei Aufzählungen und Großschreibung der Nomen beachtet?'),
    sample: 'Obstsalat für vier Personen\nDu brauchst: zwei Äpfel, zwei Bananen, eine Orange, eine Handvoll Weintrauben, einen Spritzer Zitronensaft, ein Schneidebrett, ein Messer und eine große Schüssel.\nZuerst wäschst du die Äpfel und die Weintrauben gründlich. Danach schälst du die Bananen und die Orange. Anschließend schneidest du das Obst auf dem Brett in kleine Stücke. Die Weintrauben kannst du halbieren. Nun gibst du alles in die Schüssel und träufelst etwas Zitronensaft darüber, damit die Äpfel nicht braun werden. Zum Schluss rührst du den Salat vorsichtig um. Tipp: Ein paar Minzblätter machen ihn besonders frisch.'
  });

  w({ key: 'aufgabe03', title: 'Bericht für die Schülerzeitung', kind: 'Bericht', skill: NS + '.schreiben.lesson02', minWords: 70,
    task: 'Schreibe aus den Notizen einen sachlichen Bericht für die Schülerzeitung.',
    notes: ['Sportfest der Gesamtschule am Lindenpark (erfunden)', 'Freitag, 14. Juni, ca. 10.30 Uhr', '800-m-Lauf der sechsten Klassen, Sportplatz', 'Läufer Tim (6a) stolpert über losen Schnürsenkel, stürzt in der Kurve', 'Lehrerin Frau Brandt kühlt das Knie, Sanitäter der Schule kommen', 'Tim: Schürfwunde, kann nicht weiterlaufen', 'Lauf wird nach 10 Minuten neu gestartet, Sieg: Elif (6c)', 'Sportlehrer erinnert: vor dem Start Schuhe prüfen'],
    plan: ['Überschrift', 'Einleitung: Wer? Was? Wann? Wo?', 'Hauptteil: Wie? Warum? in zeitlicher Reihenfolge', 'Schluss: Folgen'],
    help: ['Am … kam es beim … zu einem Zwischenfall.', 'Weil …, stürzte …', 'Daraufhin …', 'Der Lauf wurde …', 'Der Sportlehrer erinnerte daran, dass …'],
    criteria: crit('Beantwortet mein Bericht alle W-Fragen aus den Notizen?', 'Erzähle ich in der richtigen zeitlichen Reihenfolge, mit Einleitung, Hauptteil und Schluss?', 'Verbinde ich Sätze sinnvoll (weil, daraufhin, danach)?', 'Schreibe ich sachlich im Präteritum, ohne Gefühle und ohne wörtliche Rede?', 'Stimmen Kommas vor „weil“ und „dass“ und die Großschreibung?'),
    sample: 'Sturz beim 800-Meter-Lauf\nAm Freitag, dem 14. Juni, kam es beim Sportfest der Gesamtschule am Lindenpark zu einem Zwischenfall. Gegen 10.30 Uhr stürzte beim 800-Meter-Lauf der sechsten Klassen ein Schüler der 6a auf dem Sportplatz.\nWeil sich sein Schnürsenkel gelöst hatte, stolperte er in der Kurve und fiel hin. Die Lehrerin Frau Brandt kühlte sofort sein Knie, danach versorgten ihn die Schulsanitäter. Er hatte eine Schürfwunde und konnte nicht weiterlaufen.\nDer Lauf wurde nach etwa zehn Minuten neu gestartet. Siegerin wurde Elif aus der 6c. Der Sportlehrer erinnerte alle daran, vor dem Start die Schuhe zu prüfen.'
  });

  w({ key: 'aufgabe04', title: 'Das Geräusch im Keller', kind: 'Spannende Erzählung', skill: NS + '.erzaehlen.lesson02', minWords: 120,
    task: 'Setze die Geschichte fort. Baue Spannung auf, gestalte einen Höhepunkt und einen passenden Schluss.\n\nAnfang: „Es war schon nach zehn, als Nele ein Klopfen hörte. Es kam von unten, aus dem Keller. Ihre Eltern waren bei den Nachbarn, und sie war allein im Haus.“',
    plan: ['Einleitung ist gegeben – Gefühle von Nele zeigen', 'Hauptteil: langsam steigern (Treppe, Licht, Geräusch wird lauter)', 'Höhepunkt: Was steckt dahinter?', 'Schluss: Auflösung und Gefühl danach'],
    help: ['Ihr Herz klopfte …', 'Langsam, Stufe für Stufe …', 'Plötzlich …', 'Noch ahnte sie nicht, dass …', '„Wer ist da?“, flüsterte …'],
    criteria: crit('Passt meine Fortsetzung zum Anfang, und gibt es eine nachvollziehbare Auflösung?', 'Gibt es eine Steigerung bis zum Höhepunkt und einen Schluss?', 'Nutze ich abwechslungsreiche Satzanfänge?', 'Nutze ich Spannungsmittel (Gefühle, treffende Verben, Vorausdeutung, wörtliche Rede) und das Präteritum?', 'Stimmen die Zeichen bei wörtlicher Rede?'),
    sample: 'Nele hielt den Atem an. Tock. Tock. Tock. Das Klopfen war gleichmäßig, als würde jemand ungeduldig warten. Mit zitternden Fingern knipste sie das Treppenlicht an. Die Glühbirne flackerte.\nLangsam, Stufe für Stufe, schlich sie nach unten. Die kalte Kellerluft roch nach Kartoffeln und Waschpulver. Noch ahnte sie nicht, wie harmlos die Lösung war. Das Klopfen wurde lauter. Es kam aus dem Waschraum.\n„Wer ist da?“, flüsterte sie. Keine Antwort. Nele packte einen Besen, stieß die Tür auf – und musste lachen. Die Waschmaschine schleuderte, und ein vergessener Turnschuh schlug bei jeder Umdrehung gegen die Trommel.\nAls ihre Eltern heimkamen, saß Nele mit einem Kakao auf dem Sofa. „War alles ruhig?“, fragte ihre Mutter. „Fast“, grinste Nele.'
  });

  w({ key: 'aufgabe05', title: 'Ein Märchen weiterschreiben', kind: 'Märchen (Fortsetzung)', skill: NS + '.maerchen.lesson01', minWords: 120,
    task: 'Schreibe das Märchen weiter. Verwende mindestens drei Märchenmerkmale.\n\nAnfang: „Es war einmal ein Junge namens Lio, der fand im Brunnen seines Dorfes einen kleinen goldenen Schlüssel. Kaum hielt er ihn in der Hand, da sprach der Schlüssel: ‚Bring mich zu der Tür, zu der ich gehöre, dann wird dein Dorf nie wieder Hunger leiden.‘“',
    plan: ['Aufbruch: Lio macht sich auf den Weg', 'Begegnungen und Prüfungen (magische Zahl!)', 'Höhepunkt: die Tür', 'glückliches Ende mit typischem Schluss'],
    help: ['Am ersten Tag …', 'Da erschien …', 'Nur wer …, darf …', 'Und wenn sie nicht gestorben sind, …'],
    criteria: crit('Erkenne ich mindestens drei Märchenmerkmale in meinem Text (z. B. 3/7, Zauberwesen, Prüfung, gut/böse, Schluss)?', 'Gibt es Aufbruch, Prüfungen, Höhepunkt und ein glückliches Ende?', 'Verbinde ich die Abschnitte mit Zeitangaben (am ersten Tag, danach, endlich)?', 'Erzähle ich im Präteritum und passend zum Märchenton?', 'Stimmen Großschreibung und Zeichen bei wörtlicher Rede?'),
    sample: 'Lio steckte den Schlüssel ein und wanderte drei Tage lang. Am ersten Tag half er einer Ente, die sich im Schilf verfangen hatte. Am zweiten Tag trug er einer alten Frau den schweren Korb. Am dritten Tag stand er vor einem Berg, in dem eine winzige Tür steckte. Davor wachte ein Zwerg mit grauem Bart. „Nur wer drei gute Taten vollbracht hat, darf aufschließen“, brummte er. Da quakte die Ente aus dem Gebüsch, und die alte Frau nickte dem Zwerg zu. Lio drehte den Schlüssel, und die Tür sprang auf. Dahinter lag ein Saal voller Samen, die niemals verdarben. Lio brachte sie in sein Dorf, und von da an wuchs auf allen Feldern reiches Korn. Und wenn sie nicht gestorben sind, dann leben sie noch heute.'
  });

  w({ key: 'aufgabe06', title: 'Eine eigene Fabel', kind: 'Fabel', skill: NS + '.maerchen.lesson02', minWords: 90,
    task: 'Schreibe eine Fabel zu der Lehre: „Wer andere auslacht, wird manchmal selbst ausgelacht.“ Wähle zwei Tiere mit passenden Eigenschaften.',
    plan: ['zwei Tiere wählen (z. B. eitler Hahn, kluge Schnecke)', 'Ausgangslage', 'Rede und Gegenrede', 'überraschende Wendung', 'Lehre am Schluss'],
    help: ['Eines Tages …', '„…!“, spottete …', 'Da antwortete …', 'Doch dann …', 'Lehre: …'],
    criteria: crit('Passt die Handlung zur vorgegebenen Lehre?', 'Hat meine Fabel Ausgangslage, Rede und Gegenrede, Wendung und Lehre?', 'Ist die Wendung durch Wörter wie „doch“, „da“, „plötzlich“ klar markiert?', 'Haben die Tiere typische Eigenschaften und sprechen sie wörtlich?', 'Stimmen die Zeichen bei wörtlicher Rede?'),
    sample: 'Ein Hahn stand auf dem Misthaufen und sah eine Schnecke, die langsam über den Weg kroch. „Bis du drüben bist, ist Winter!“, spottete er laut, und die Hühner gackerten mit. Die Schnecke antwortete ruhig: „Langsam komme ich auch an.“ Der Hahn plusterte sich auf und wollte zeigen, wie schnell er war. Mit einem großen Satz sprang er vom Misthaufen – und landete mitten in der Regenpfütze. Nass und schlammig stand er da. Nun lachte der ganze Hof über ihn, und die Schnecke kroch gemächlich an ihm vorbei.\nLehre: Wer andere auslacht, wird manchmal selbst ausgelacht.'
  });

  w({ key: 'aufgabe07', title: 'Brief an die Schülervertretung', kind: 'Argumentation', skill: NS + '.argumentieren.lesson01', minWords: 100,
    task: 'Die Schülervertretung überlegt, ob es in den großen Pausen eine Spieleausleihe (Bälle, Seile, Brettspiele) geben soll. Schreibe einen Brief, in dem du deine Meinung mit mindestens zwei Argumenten und Beispielen begründest.',
    plan: ['Anrede', 'Einleitung: Anlass und deine Meinung', 'Argument 1 mit Begründung und Beispiel', 'Argument 2 mit Begründung und Beispiel', 'Schluss: Zusammenfassung, Vorschlag, Gruß'],
    help: ['Liebe Schülervertretung,', 'Ich bin der Meinung, dass …', 'Ein wichtiger Grund ist, dass …', 'Zum Beispiel …', 'Außerdem …', 'Deshalb schlage ich vor, …', 'Viele Grüße'],
    criteria: crit('Nenne ich klar meine Meinung und mindestens zwei Argumente mit Beispiel?', 'Hat mein Brief Anrede, Einleitung, Hauptteil, Schluss und Gruß?', 'Nutze ich Verknüpfungen wie „weil“, „außerdem“, „deshalb“?', 'Schreibe ich höflich und sachlich?', 'Steht vor „weil“ und „dass“ ein Komma?'),
    sample: 'Liebe Schülervertretung,\nich habe gehört, dass ihr über eine Spieleausleihe in den großen Pausen nachdenkt. Ich bin der Meinung, dass das eine sehr gute Idee ist.\nEin wichtiger Grund ist, dass wir uns in der Pause mehr bewegen würden. Zum Beispiel könnten wir mit Springseilen oder einem Basketball spielen, statt nur herumzustehen. Danach kann man sich im Unterricht besser konzentrieren.\nAußerdem würden Kinder aus verschiedenen Klassen zusammen spielen. Bei einem Brettspiel lernt man schnell neue Leute kennen, auch wenn man noch nicht lange an der Schule ist.\nDeshalb schlage ich vor, dass jede Klasse abwechselnd einen Ausleihdienst übernimmt. So bleibt alles ordentlich.\nViele Grüße\neine Schülerin / ein Schüler der 6. Klasse'
  });

  w({ key: 'aufgabe08', title: 'Tagebucheintrag aus Janniks Sicht', kind: 'Perspektivwechsel', skill: NS + '.erzaehlen.lesson02', minWords: 90,
    task: 'Lies den Lesetext „Der Zettel im Spind“. Schreibe einen Tagebucheintrag aus der Sicht von Jannik am Abend dieses Mittwochs. Was hat er gedacht und gefühlt, als er den Zettel schrieb und im Bootshaus wartete?',
    plan: ['Datum und Anrede („Liebes Tagebuch“)', 'Warum die Idee mit dem Zettel?', 'Gefühle beim Warten (Sorge, kommt sie überhaupt?)', 'Moment der Überraschung', 'Gefühl am Abend'],
    help: ['Liebes Tagebuch, heute …', 'Ich hatte die Idee, weil …', 'Als wir im Bootshaus warteten, …', 'Ich war so erleichtert, als …'],
    criteria: crit('Passt alles zu den Ereignissen im Lesetext?', 'Erzähle ich die Ereignisse in sinnvoller Reihenfolge?', 'Verbinde ich Gedanken mit „weil“, „als“, „obwohl“?', 'Schreibe ich konsequent aus Janniks Ich-Perspektive mit Gefühlen?', 'Stimmen Kommas bei Nebensätzen und die Großschreibung?'),
    sample: 'Mittwoch, abends\nLiebes Tagebuch,\nheute war ein aufregender Tag. Schon seit Wochen wollten wir die Neue in unsere Ruder-AG einladen, aber ich habe mich nie getraut, sie einfach anzusprechen. Deshalb hatte Mira die Idee mit dem Zettel. Ich habe ihn heute früh in ihren Spind gesteckt und war danach total nervös. In Mathe hat sie mich dauernd angeschaut. Ich glaube, sie hat etwas geahnt!\nIm Bootshaus haben wir fast eine halbe Stunde gewartet. Ich dachte schon, sie kommt gar nicht. Als die Tür endlich knarrte, hätte ich vor Aufregung fast das Plakat fallen lassen. Aber dann hat sie gelacht und ist sofort mit ins Boot gestiegen. Ich bin froh, dass wir es gemacht haben.'
  });

  /* ---------------- SPRECHEN ---------------- */
  function o(x) { x.id = NS + '.sprechen.' + x.key; D.oral.push(x); }
  o({ key: 'szenario01', title: 'Wohin geht der Wandertag?', kind: 'Gruppengespräch (3 Personen)',
    goal: 'Ihr einigt euch fair auf ein Ziel und begründet eure Vorschläge.',
    roles: ['Person A möchte in den Kletterwald: Bewegung, Teamgeist, man hilft sich gegenseitig.', 'Person B möchte ins Naturkundemuseum: auch bei Regen möglich, passt zum Biologieunterricht.', 'Person C möchte an den See: günstig, Picknick, für alle machbar.'],
    steps: ['Jede Person nennt ihren Vorschlag mit einer Begründung und einem Beispiel.', 'Die anderen fragen nach oder fassen zusammen („Du meinst also …?“).', 'Sammelt Vor- und Nachteile.', 'Einigt euch oder findet einen Kompromiss.'],
    phrases: ['Ich schlage vor, dass …, weil …', 'Habe ich dich richtig verstanden, dass …?', 'Ich verstehe deinen Punkt, aber …', 'Wie wäre es, wenn wir …?'],
    reflect: ['Durfte jede Person ausreden?', 'Wurde mindestens einmal nachgefragt oder zusammengefasst?', 'Gab es am Ende ein gemeinsames Ergebnis?', 'Was würdet ihr beim nächsten Mal anders machen?'] });
  o({ key: 'szenario02', title: 'Eine Fabel nacherzählen', kind: 'Nacherzählung (allein, mit Zuhörer)',
    goal: 'Du erzählst die Fabel „Der Pfau und der Spatz“ frei und in der richtigen Reihenfolge nach.',
    roles: ['Erzählerin/Erzähler: erzählt mithilfe eines Stichwortzettels.', 'Zuhörerin/Zuhörer: hört zu und gibt mit den Fragen unten Rückmeldung.'],
    steps: ['Lies die Fabel (Bereich Üben → Lesen) noch einmal.', 'Schreibe höchstens acht Stichwörter auf.', 'Erzähle die Fabel im Präteritum mit eigenen Worten.', 'Nenne am Schluss die Lehre.'],
    phrases: ['Eines Morgens …', 'Daraufhin antwortete …', 'Doch plötzlich …', 'Die Lehre der Fabel ist: …'],
    reflect: ['Stimmte die Reihenfolge der Ereignisse?', 'Wurde frei erzählt und nicht abgelesen?', 'Wurde die Lehre genannt?', 'War das Tempo passend, mit Pausen?'] });
  o({ key: 'szenario03', title: 'Anruf beim Fundbüro', kind: 'Rollenspiel (2 Personen)',
    goal: 'Du führst ein höfliches Telefongespräch und beschreibst einen Gegenstand genau.',
    roles: ['Anrufer/in: hat die Sporttasche aus Schreibaufgabe 1 verloren (erfundene Angaben).', 'Mitarbeiter/in im Fundbüro: fragt nach Aussehen, Ort und Zeit und nach einer Möglichkeit zur Rückmeldung.'],
    steps: ['Begrüßung und Name nennen (Fantasiename).', 'Anliegen kurz erklären.', 'Gegenstand genau beschreiben.', 'Nachfragen beantworten, Vereinbarung wiederholen.', 'Bedanken und verabschieden.'],
    phrases: ['Guten Tag, hier spricht …', 'Ich rufe an, weil …', 'Die Tasche ist … und hat …', 'Habe ich richtig verstanden, dass …?', 'Vielen Dank für Ihre Hilfe. Auf Wiederhören!'],
    reflect: ['Wurden Begrüßung und Verabschiedung höflich gestaltet?', 'War die Beschreibung so genau, dass man die Tasche erkennt?', 'Wurde die Vereinbarung am Ende wiederholt?', 'War die Stimme deutlich und nicht zu schnell?'] });

  /* ---------------- ZUHÖREN: Vorlesen durch eine andere Person ---------------- */
  function h(x) { x.id = NS + '.zuhoeren.' + x.key; x.questions = D.bank(x.id, x.questions, NS + '.argumentieren.lesson02'); D.listening.push(x); }
  h({ key: 'hoertext01', title: 'Durchsage: Änderung beim Ausflug',
    text: 'Achtung, eine Durchsage für die Klassen 6a und 6b: Der Ausflug zum Freilichtmuseum findet wie geplant am Donnerstag statt. Wegen einer Baustelle fährt der Bus aber nicht vom Schulhof ab, sondern von der Haltestelle am Rathaus. Treffpunkt ist um 7.45 Uhr. Bitte bringt wetterfeste Kleidung, ein Lunchpaket und eine Trinkflasche mit. Das Eintrittsgeld von 6 Euro sammelt Frau Demir bis Mittwoch ein. Wer an diesem Tag krank ist, meldet sich bitte wie immer im Sekretariat ab. Die Rückkehr ist gegen 15 Uhr am Rathaus geplant. Ich wiederhole: Treffpunkt Donnerstag, 7.45 Uhr, Haltestelle am Rathaus.',
    questions: [
      mc('q01', 'Wo ist der Treffpunkt?', ['an der Haltestelle am Rathaus', 'auf dem Schulhof', 'am Freilichtmuseum', 'im Sekretariat'], 0, 'Wegen der Baustelle fährt der Bus vom Rathaus ab.'),
      mc('q02', 'Um wie viel Uhr ist der Treffpunkt?', ['7.45 Uhr', '8.15 Uhr', '15 Uhr', '7.15 Uhr'], 0, 'Die Uhrzeit wird am Ende wiederholt: 7.45 Uhr.'),
      mc('q03', 'Wie viel kostet der Eintritt?', ['6 Euro', '16 Euro', '5 Euro', 'nichts'], 0, 'Frau Demir sammelt 6 Euro ein.'),
      mc('q04', 'Was sollen die Kinder <b>nicht</b> laut Durchsage mitbringen?', ['ein Handy-Ladegerät', 'wetterfeste Kleidung', 'ein Lunchpaket', 'eine Trinkflasche'], 0, 'Ein Ladegerät wurde nicht genannt.')
    ] });
  h({ key: 'hoertext02', title: 'Der Hund an der Bushaltestelle',
    text: 'Jeden Morgen um halb acht wartete an der Bushaltestelle in der Ahornstraße ein brauner Hund mit einem roten Halsband. Er setzte sich neben die Bank, als würde er auch auf den Bus warten. Die Kinder nannten ihn „Kapitän“, weil er immer so ernst schaute. Wenn der Bus kam, stieg er nie ein. Er sah nur zu, wie sich die Türen schlossen, und trabte dann davon. Eines Tages fehlte Kapitän. Am nächsten Tag auch. Die Kinder machten sich Sorgen. Schließlich fragte Ida den Busfahrer. Der lächelte: „Kapitän gehört Frau Lenz. Früher hat er sie jeden Morgen zur Haltestelle begleitet, weil sie mit dem Bus zur Arbeit gefahren ist. Seit sie in Rente ist, ist er aus Gewohnheit allein hingegangen. Jetzt ist sie zu ihrer Tochter aufs Land gezogen.“ Ida war ein bisschen traurig. Aber am Freitag hing an der Haltestelle ein Foto: Kapitän auf einer großen Wiese. Darunter stand: „Viele Grüße an die Kinder aus der Ahornstraße!“',
    questions: [
      mc('q01', 'Warum nannten die Kinder den Hund „Kapitän“?', ['weil er immer so ernst schaute', 'weil er Boote mochte', 'weil er eine Mütze trug', 'weil er so groß war'], 0, 'Im Text heißt es: „weil er immer so ernst schaute“.'),
      mc('q02', 'Warum kam der Hund jeden Morgen zur Haltestelle?', ['aus Gewohnheit, weil er früher Frau Lenz begleitet hatte', 'weil er Bus fahren wollte', 'weil die Kinder ihn fütterten', 'weil der Busfahrer ihn rief'], 0, 'Der Busfahrer erklärt: aus Gewohnheit.'),
      mc('q03', 'Wohin ist Frau Lenz gezogen?', ['zu ihrer Tochter aufs Land', 'in die Ahornstraße', 'in ein Hotel', 'ans Meer'], 0, 'Sie ist zu ihrer Tochter aufs Land gezogen.'),
      mc('q04', 'Was hing am Freitag an der Haltestelle?', ['ein Foto von Kapitän mit einem Gruß', 'ein Suchplakat', 'ein neuer Fahrplan', 'ein rotes Halsband'], 0, 'Ein Foto: Kapitän auf einer Wiese mit Grüßen an die Kinder.')
    ] });
})(window.DK6Data);
