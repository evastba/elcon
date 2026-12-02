
export interface Projektfeld {
  label: string;
  value: string;
}

/** Übersetzte Textbestandteile eines Projekts für die englische Fassung. */
export interface ProjektdetailEn {
  titel: string;
  kachel?: string;
  absaetze: string[];
  felder: Projektfeld[];
}

export interface Projektdetail {
  /** Adresse der Detailseite: /projekte/<slug>/ */
  slug: string;
  titel: string;
  /** Kurzbezeichnung „Projektname, Stadt“ für den Browsertitel. */
  kachel?: string;
  absaetze: string[];
  felder: Projektfeld[];
  /** Dateinamen in src/assets/projekte. */
  bilder?: string[];
  /**
   * Herkunft der Angaben: Adresse der Projektseite auf der bisherigen
   * Unternehmenswebsite, leer bei Angaben, die der Kunde direkt geliefert hat.
   */
  quelle: string;
  /**
   * Englische Fassung der Texte, unter /en/projects/<slug>/ ausgegeben.
   * Wird aus ÜBERSETZUNGEN zusammengeführt — Slug, Bilder und Quelle gelten
   * für beide Sprachen und stehen deshalb nur einmal oben.
   */
  en?: ProjektdetailEn;
}

/**
 * Projektdetails.
 *
 * Grundlage sind die Projektseiten von www.elcon-led.com (Adresse jeweils in
 * `quelle`), überarbeitet nach den Korrekturen des Kunden: einheitliche Titel
 * („<Projekt> in <Stadt>, <Land>, <Jahr>“), Präteritum, kurzer Einleitungstext
 * als erster Absatz, Projektdaten in fester Reihenfolge (Projekt,
 * Beschreibung, Baubeginn, Bauzeit, Auftraggeber, Generalunternehmer,
 * ELCON-Auftrag, Montagedauer, Besonderheiten). Was im Projektdaten-Kasten
 * steht, wird im Fließtext nicht wiederholt. Fehlende Angaben sind nicht als
 * Platzhalter eingetragen, sondern als TODO(Kunde) im Code vermerkt.
 * Fotos liegen nur für das Nord-Stream-1-Projekt vor.
 */
const PROJEKTE: Projektdetail[] = [
  {
    slug: 'nord-stream-2011',
    titel: 'Nord Stream 1-Pipeline, 2010–2012',
    kachel: 'Nord Stream 1-Pipeline, Ostsee',
    absaetze: [
      'Im Rahmen des Baus der Nord Stream 1-Pipeline von Russland nach Deutschland wurde ELCON u. a. mit der Verlegung von Spezialkabeln sowie dem Anschluss sämtlicher Messpunkte und Geräte betraut. Im Auftragsvolumen enthalten waren ebenfalls Inbetriebnahme und Inbetriebsetzung. Von großem Vorteil war hierbei die jahrzehntelange Erfahrung mit Projekten in der Russischen Föderation.',
      'Die Nord Stream 1-Pipeline ist eine Gasleitung, bestehend aus zwei jeweils rund 1.230 Kilometer langen Leitungssträngen auf dem Grund der Ostsee. Die Trasse führt von der Bucht von Portovaja nahe Wyborg/Russland bis zur deutschen Ostseeküste nach Lubmin nahe Greifswald, Mecklenburg-Vorpommern, und verband die Europäische Union direkt mit einigen der größten Erdgasreserven der Welt in Russland.',
    ],
    felder: [
      { label: 'Bauvorhaben', value: 'Gasleitung von Wyborg/Russland nach Greifswald/Deutschland' },
      { label: 'Auftraggeber', value: 'Nord Stream AG' },
      { label: 'Leistungsumfang', value: 'Im Rahmen dieses Projektes war ELCON mit den Elektroarbeiten beauftragt.\nFolgende Leistungen wurden ausgeführt:\n- Verlegung der Rohre für die Kabel\n- Verlegung von 170 km stahlarmiertem Kabel\n- Verlegung und Anschluss von Kabeln und Komponenten in explosionsgeschützter Ausführung\n- Anschluss sämtlicher Messpunkte\n- Anschluss aller Geräte\n- Inbetriebnahme\n- Inbetriebsetzung' },
      { label: 'Mitarbeiter', value: 'Für dieses Projekt wurden 160 ELCON-Mitarbeiter und 4 ELCON-Projektleiter eingesetzt.' },
      { label: 'Besonderheiten', value: 'Für die Leistungserbringung stand ein Zeitraum von ca. 7 Monaten zur Verfügung. Die Arbeiten wurden im Schichtbetrieb 24 Stunden täglich an 7 Tagen die Woche ausgeführt.' },
    ],
    bilder: [
      'nord-stream-elcon-liefert-elt-te-01.jpg',
      'nord-stream-elcon-liefert-elt-te-02.jpg',
      'nord-stream-elcon-liefert-elt-te-03.jpg',
      'nord-stream-elcon-liefert-elt-te-04.jpg',
      'nord-stream-elcon-liefert-elt-te-05.jpg',
      'nord-stream-elcon-liefert-elt-te-06.jpg',
      'nord-stream-elcon-liefert-elt-te-07.jpg',
      'nord-stream-elcon-liefert-elt-te-08.jpg',
    ],
    quelle: 'https://www.elcon-led.com/n/1/74/nord-stream-elcon-liefert-elt-technik-fuer-offshore-gaspipeline-2011',
  },
  {
    slug: 'nord-stream-2-seit-2018',
    titel: 'Nord Stream 2-Pipeline, ab 2018',
    kachel: 'Nord Stream 2-Pipeline, Ostsee',
    absaetze: [
      'ELCON lieferte die Elektrotechnik für das Gaspipeline-Projekt „Nord Stream 2“.',
      'Wie bereits beim Bau der Nord Stream 1-Pipeline im Jahr 2011 war ELCON auch am Bau der Nord Stream 2-Pipeline beteiligt.',
      'Von großem Vorteil waren hierbei die jahrzehntelange Erfahrung mit Projekten in der Russischen Föderation sowie die Mitarbeit am Projekt Nord Stream 1.',
      'Aktuell führt ELCON laufende Wartungsarbeiten an der Nord Stream 2-Pipeline aus.',
      'Die Nord Stream 2-Pipeline ist eine Gasleitung, bestehend aus zwei jeweils rund 1.230 Kilometer langen Leitungssträngen auf dem Grund der Ostsee. Die Trasse führt von Ust-Luga in Russland bis zur deutschen Ostseeküste nach Lubmin nahe Greifswald, Mecklenburg-Vorpommern, und sollte die Europäische Union auch hier direkt mit einigen der größten Erdgasreserven der Welt in Russland verbinden.',
    ],
    // TODO(Kunde): Bauzeit, Auftraggeber, Generalunternehmer und Montagedauer für Nord Stream 2 fehlen.
    felder: [
      { label: 'Bauvorhaben', value: 'Gasleitung von Ust-Luga/Russland nach Lubmin/Deutschland' },
      { label: 'Baubeginn', value: '2018' },
      { label: 'ELCON-Auftrag', value: 'U. a. Verlegung von Spezialkabeln sowie Anschluss sämtlicher Messpunkte und Geräte' },
    ],
    quelle: 'https://www.elcon-led.com/n/125/74/nordstream-ii-seit-2018',
  },
  {
    slug: 'nord-stream-wartung-seit-2012',
    titel: 'Nord Stream 1-Pipeline – Wartung und Instandhaltung, 2012–2023',
    kachel: 'Nord Stream 1-Pipeline, Wartung',
    absaetze: [
      'Von 2012 bis 2023 war ELCON für die Wartung und Instandhaltung der Anlagen der Nord Stream 1-Pipeline verantwortlich.',
      'Zuvor war ELCON beim Bau der Pipeline mit der Verlegung von Spezialkabeln und der Planung und Installation von elektrotechnischen Anlagen sowie dem Anschluss elektrischer Messpunkte und Geräte betraut. Die Pipeline wurde im November 2011 erfolgreich in Betrieb genommen.',
    ],
    // TODO(Kunde): Auftraggeber der Wartung fehlt.
    felder: [
      { label: 'Projekt', value: 'Nord Stream 1-Pipeline, Ostsee' },
      { label: 'Beschreibung', value: 'Wartung und Instandhaltung der Anlagen der Pipeline' },
      { label: 'Zeitraum', value: '2012–2023' },
      { label: 'ELCON-Auftrag', value: 'Wartung und Instandhaltung der elektrotechnischen Anlagen, Messpunkte und Geräte' },
      { label: 'Besonderheiten', value: 'Anschlussauftrag an die Beteiligung von ELCON beim Bau der Pipeline (Inbetriebnahme November 2011)' },
    ],
    quelle: 'https://www.elcon-led.com/n/15/74/nord-stream-i-wartung-und-instandhaltung-seit-2012',
  },
  {
    slug: 'deutsche-botschaft-kiew-2005',
    titel: 'Deutsche Botschaft in Kiew, Ukraine, 2005',
    kachel: 'Deutsche Botschaft, Kiew',
    absaetze: [
      'Nach den Anschlägen vom 11. September 2001 wurden die Sicherheitskonzepte deutscher Auslandsvertretungen weltweit überarbeitet und erweitert.\nIm Zuge dessen modernisierte ELCON in der Deutschen Botschaft in Kiew die Elektrotechnik, die technische Gebäudeausrüstung und die Sicherheitstechnik nach aktuellem Stand.',
    ],
    felder: [
      { label: 'Projekt', value: 'Deutsche Botschaft in Kiew' },
      { label: 'Beschreibung', value: 'Neues Sicherheitsgebäude für das Visaamt' },
      { label: 'Baubeginn', value: '2005' },
      { label: 'Bauzeit', value: 'ca. 6 Monate' },
      { label: 'Auftraggeber', value: 'Auswärtiges Amt' },
      { label: 'Generalunternehmer', value: 'Fa. Bautech' },
      { label: 'ELCON-Auftrag', value: 'Gesamte Elektro-, Haus- und Sicherheitstechnik' },
      { label: 'Besonderheiten', value: 'ELCON schuf auf kleinem Raum einen sehr hohen Sicherheitsstandard und realisierte ihn in kurzer Zeit ohne Störung des laufenden Betriebes.' },
    ],
    quelle: 'https://www.elcon-led.com/n/50/74/deutsche-botschaft-in-kiew-2005',
  },
  {
    slug: 'brauerei-susyndar-almaty-2003',
    titel: 'Brauerei Susyndar in Almaty, Kasachstan, 2003',
    kachel: 'Brauerei Susyndar, Almaty',
    absaetze: [
      'ELCON übernahm die Planung der Elektrotechnik für die Brauerei Susyndar in Almaty, Kasachstan.',
    ],
    felder: [
      { label: 'Projekt', value: 'Brauerei Susyndar in Almaty, Kasachstan' },
      { label: 'Baubeginn', value: 'Januar 2003' },
      { label: 'Auftraggeber', value: 'Fa. Huppmann' },
      { label: 'Generalunternehmer', value: 'Fa. Huppmann' },
      { label: 'ELCON-Auftrag', value: 'Planung Elektrotechnik' },
      { label: 'Besonderheiten', value: 'Die Brauerei durfte nicht abgeschaltet werden. Der Betrieb lief weiter.' },
    ],
    quelle: 'https://www.elcon-led.com/n/55/74/brauerei-almaty-sosnadar-2006',
  },
  {
    slug: 'schweizer-botschaft-kiew-2005',
    titel: 'Schweizer Botschaft in Kiew, Ukraine, 2005',
    kachel: 'Schweizer Botschaft, Kiew',
    absaetze: [
      'ELCON stattete die Schweizer Botschaft in Kiew als technischer Generalunternehmer mit neuer Elektro- und HKLS-Technik aus.',
    ],
    felder: [
      { label: 'Projekt', value: 'Schweizer Botschaft in Kiew' },
      { label: 'Beschreibung', value: 'Komplette Elektrotechnik und HKLS-Technik (Heizung, Klima, Lüftung, Sanitär) wurden neu installiert. Alle Installationen wurden nach dem neuesten Stand der Gebäudetechnik ausgeführt.' },
      { label: 'Baubeginn', value: 'September 2005' },
      { label: 'Bauzeit', value: '11 Monate' },
      { label: 'Auftraggeber', value: 'Schweizerische Eidgenossenschaft' },
      { label: 'Generalunternehmer', value: 'Fa. Lei AG' },
      { label: 'ELCON-Auftrag', value: 'Die gesamte Technik als technischer GU' },
      { label: 'Montagedauer', value: '8 Monate' },
      { label: 'Besonderheiten', value: 'Ein altes freistehendes Gebäude wurde komplett erneuert und auf einen technisch hohen Standard gebracht – mit Sicherheitsschleuse, Visaamt, Botschaft und Botschafterwohnung. ELCON lieferte auch alle haustechnischen Komponenten.' },
    ],
    quelle: 'https://www.elcon-led.com/n/52/74/schweizer-botschaft-kiew-2005',
  },
  {
    slug: 'porsche-zentrum-moskau-2006',
    titel: 'Porsche Zentrum in Moskau, Russland, 2006',
    kachel: 'Porsche Zentrum, Moskau',
    absaetze: [
      'Großzügige Ausstellungsflächen, anspruchsvoller Showroom, repräsentative Ausstattung – das waren die Merkmale des Porsche Autozentrums in Moskau. ELCON war hier für die Ausführung der gesamten technischen Gebäudeausrüstung zuständig.',
    ],
    felder: [
      { label: 'Projekt', value: 'Porsche Zentrum in Moskau, Russland' },
      { label: 'Beschreibung', value: 'Neubau des Porsche Autozentrums in Moskau' },
      { label: 'Projekt-Volumen', value: 'Ca. 10 Mio\nElcon-Anteil 3,5 Mio Euro' },
      { label: 'Baubeginn', value: 'Mai 2006' },
      { label: 'Bauzeit', value: '12 Monate' },
      { label: 'Auftraggeber', value: 'Fa. Unger Stahlbau' },
      { label: 'Generalunternehmer', value: 'Fa. Unger Stahlbau' },
      { label: 'ELCON-Auftrag', value: 'Ausführung der technischen Gebäudeausrüstung' },
      { label: 'Montagedauer', value: '12 Monate' },
    ],
    quelle: 'https://www.elcon-led.com/n/60/74/porsche-zentrale-in-moskau-2006',
  },
  {
    slug: 'general-motors-hauptquartier-moskau-2008',
    titel: 'Hauptverwaltung General Motors in Moskau, Russland, 2008',
    kachel: 'Hauptverwaltung General Motors, Moskau',
    absaetze: [
      'Komplettausbau der 9. und 10. Etage im Nordturm mit einer Nutzfläche von ca. 4.500 m².',
      'Die Übergabe der neuen Hauptzentrale an General Motors erfolgte zum vereinbarten Termin.',
    ],
    felder: [
      { label: 'Bauvorhaben', value: 'Hauptverwaltung General Motors im Nordturm, Moskau City' },
      { label: 'Bauzeit', value: '3 Monate' },
      { label: 'Auftraggeber', value: 'General Motors Auto' },
      { label: 'Bauvolumen', value: '4,5 Mio. Euro' },
      { label: 'Leistungsumfang', value: 'Im Rahmen dieses Projektes wurde die neue Hauptverwaltung von General Motors mit hochwertigen Büroeinheiten im neuen International Business Center im Bezirk Moskau City realisiert.\nFolgende Leistungen wurden ausgeführt:\n- Trockenbau und abgehängte Decken\n- Doppelboden\n- Maler- und Spachtelarbeiten\n- Innentüren, Glastrennwände und Einbaumöbel\n- Elektroanlage\n- Lüftungsanlage\n- Klimaanlage\n- Sanitäranlagen\n- Sonnenschutz\n- Brandmeldeanlage\n- Gaslöschanlagen' },
      { label: 'Besonderheiten', value: 'Für die Leistungserbringung stand ein Zeitraum von 3 Monaten zur Verfügung. Aufgrund der kurzen Bauzeit wurden die Arbeiten im Schichtbetrieb über 24 Stunden täglich ausgeführt. In Spitzenzeiten waren bis zu 175 Arbeitskräfte am Bauvorhaben aktiv.' },
    ],
    quelle: 'https://www.elcon-led.com/n/62/74/hauptquartier-general-motors-moskau-2008',
  },
  {
    slug: 'selgros-einkaufsmaerkte-2008',
    titel: 'Selgros Cash & Carry Einkaufsmärkte in Russland, 2008',
    kachel: 'Selgros Cash & Carry, Russland',
    absaetze: [
      'Für SELGROS Cash & Carry war Russland ein riesiger Markt mit viel Potenzial. Schon im Dezember 2008 wurde der erste SELGROS-Markt in Kotelniki nahe Moskau eröffnet. Zahlreiche weitere Märkte in verschiedenen Städten folgten.',
      'Als in Russland seit Jahren tätiger Gebäudeausrüster plante, projektierte und installierte ELCON die technische Gebäudeausrüstung der neuen Einkaufsmärkte in den Städten Moskau, Tula, Kasan (Republik Tatarstan), in Rjasan, in Wolgograd und in Rostow am Don.',
    ],
    // TODO(Kunde): Baubeginn, Bauzeit, Auftraggeber und Generalunternehmer für Selgros fehlen.
    felder: [
      { label: 'Projekt', value: 'Selgros Cash & Carry Einkaufsmärkte in Russland' },
      { label: 'Beschreibung', value: 'Technische Gebäudeausrüstung neuer Großmärkte' },
      { label: 'Standorte', value: 'Moskau (Kotelniki), Tula, Kasan (Republik Tatarstan), Rjasan, Wolgograd, Rostow am Don' },
      { label: 'Eröffnung erster Markt', value: 'Dezember 2008, Kotelniki bei Moskau' },
      { label: 'ELCON-Auftrag', value: 'Planung, Projektierung und Installation der technischen Gebäudeausrüstung' },
    ],
    quelle: 'https://www.elcon-led.com/n/13/74/selgros-technische-gebaeudeausruestung-fuer-selgros-einkaufsmaerkte-in-russland-2008',
  },
  {
    slug: 'schweizer-konsulat-st-petersburg-2006',
    titel: 'Schweizer Konsulat in St. Petersburg, Russland, 2006',
    kachel: 'Schweizer Konsulat, St. Petersburg',
    absaetze: [
      'Für das Schweizer Konsulat in St. Petersburg erneuerte ELCON die elektrotechnische Ausstattung eines Altbaus.',
    ],
    felder: [
      { label: 'Projekt', value: 'Schweizer Konsulat in St. Petersburg' },
      { label: 'Baubeginn', value: 'März 2006' },
      { label: 'Bauzeit', value: 'März bis Juli 2006' },
      { label: 'Auftraggeber', value: 'Schweizerische Eidgenossenschaft' },
      { label: 'Generalunternehmer', value: 'Lei AG' },
      { label: 'ELCON-Auftrag', value: 'Gesamte Sicherheitstechnik, Beleuchtung, Schalter, Steckdosen, EDV, Schleusensteuerung etc.' },
      { label: 'Montagedauer', value: 'ca. 3 Monate' },
      { label: 'Besonderheiten', value: 'In einem alten Gebäude wurde die gesamte Elektrotechnik in sehr kurzer Zeit komplett erneuert.' },
    ],
    quelle: 'https://www.elcon-led.com/n/58/74/schweizer-konsulat-in-st-petersburg-2006',
  },
  {
    slug: 'schweizer-botschaft-moskau-2005',
    titel: 'Schweizer Botschaft in Moskau, Russland, 2005',
    kachel: 'Schweizer Botschaft, Moskau',
    absaetze: [
      'Für die Schweizer Botschaft in Moskau war ELCON an der Renovierung des Visaamts beteiligt.',
    ],
    felder: [
      { label: 'Projekt', value: 'Schweizer Botschaft in Moskau' },
      { label: 'Beschreibung', value: 'Renovierung Visaamt' },
      { label: 'Projekt-Volumen', value: 'Ca. 600.000 Euro\nElcon-Anteil 100.000 Euro' },
      { label: 'Baubeginn', value: 'Juni 2005' },
      { label: 'Bauzeit', value: '5 Monate' },
      { label: 'Auftraggeber', value: 'Fa. Lei AG' },
      { label: 'Generalunternehmer', value: 'Fa. Lei AG' },
      { label: 'ELCON-Auftrag', value: 'Planung und Ausführung der elektrischen Anlagen und des PC-Netzes' },
      { label: 'Montagedauer', value: '5 Monate' },
    ],
    quelle: 'https://www.elcon-led.com/n/51/74/schweizer-botschaft-in-moskau-2005',
  },
  {
    slug: 'continental-automotive-kaluga-2011',
    titel: 'Fertigungsanlagen Continental Automotive Systems Rus in Kaluga, Russland, 2011',
    kachel: 'Continental Automotive Systems Rus, Kaluga',
    absaetze: [
      'Am Automotive-Produktionsstandort Kaluga investierte Continental in den Ausbau seiner Fertigungsanlagen, in denen überwiegend Motorsteuergeräte produziert wurden, aber auch Komponenten für Kraftstoffversorgung und Einspritzanlagen. ELCON wurde bei diesem Projekt mit umfassenden Aufgaben in den Bereichen Baumanagement, technische Wartung, Instandhaltung, Reparatur und Erneuerung betraut.',
    ],
    felder: [
      { label: 'Bauvorhaben', value: 'Ausbau, Renovierung und Instandhaltung der Fertigungsstätten' },
      { label: 'Auftraggeber', value: 'Continental Automotive Systems Rus' },
      { label: 'Leistungsumfang', value: 'Im Rahmen dieses Projektes hat ELCON zusätzlich zu den auszuführenden Arbeiten in den einzelnen Gewerken das Baumanagement für alle Baumaßnahmen übernommen.\nFolgende Leistungen wurden ausgeführt:\n- schlüsselfertige Dienstleistungen für alle aufgeführten Bereiche\n- Baumanagement für alle Baumaßnahmen (z. B. Fenster, Türen, Maler- und Wandarbeiten)\n\nAusführung von Arbeiten in den Bereichen:\n- Heizungstechnik\n- Klimatechnik\n- Lüftungstechnik\n- Sanitärinstallationen, Bäder, Fliesenarbeiten\n- Elektrotechnik\n- Netzwerktechnik\n- EDV-Anlage mit Doppelboden, Server, Hardware, Software\n- Montage von Reinstarbeitsplätzen\n- Reinigung und Enthärtung des Wassers für Platinen-Produktion\n- Materialbeschaffung zu 90 % aus Deutschland\n- Logistik\n- mehrsprachige Projektdokumentation' },
      { label: 'Besonderheiten', value: 'Die Montage der Reinstarbeitsplätze und die Aufbereitung des Wassers für die Platinen-Produktion erforderten Spezialwissen und Spezialausrüstung.' },
    ],
    quelle: 'https://www.elcon-led.com/n/49/74/fertigungsanlagen-continental-automotive-systems-rus-2011',
  },
  {
    slug: 'vw-werk-kaluga-2008',
    titel: 'Volkswagenwerk in Kaluga, Russland, 2008–2009',
    kachel: 'Volkswagenwerk, Kaluga',
    absaetze: [
      'Kaluga liegt im Zentrum des europäischen Teils Russlands rund 160 Kilometer südwestlich von Moskau. Kaluga gilt als bedeutende Forschungs- und Industriestadt und ist Verwaltungssitz der Landesregierung Kaluga. Hier entstand in zwei Bauabschnitten das neue Volkswagenwerk, in dem ELCON mit der Fernmelde- und Dateninstallation beauftragt war.',
    ],
    felder: [
      { label: 'Projekt', value: 'Neubau Montage- und Fertigungswerk in Kaluga, der neu entstehenden Autometropole Russlands.\nGeplante Jahreskapazität ab 2009: bis zu 150.000 Fahrzeuge. Durch Folgeinvestitionen von Volkswagen in der Dienstleistungs- und Zulieferindustrie sollten insgesamt rund 10.000 neue Arbeitsplätze entstehen.' },
      { label: 'Beschreibung', value: 'Fernmelde- und Dateninstallation im Volkswagenwerk in Kaluga, Technopark „Grabzewo“' },
      { label: 'Projekt-Volumen', value: 'mehr als 500 Mio Euro davon ca. 3 Mio. Euro Elcon-Auftrag' },
      { label: 'Baubeginn ELCON', value: 'März 2008' },
      { label: 'Bauzeit', value: '2 Bauabschnitte – bis Dezember 2009' },
      { label: 'Auftraggeber', value: 'Volkswagen Russia' },
      { label: 'Generalunternehmer', value: 'Volkswagen' },
      { label: 'ELCON-Auftrag', value: 'Ausführung von Fernmelde- und Dateninstallationen\n- komplette Installation der Serverräume\n- Klimatisierung der Serverräume' },
      { label: 'Beteiligte Fachkräfte', value: '3' },
      { label: 'Beteiligte Monteure', value: '35' },
      { label: 'Kategorie', value: 'Industrie/Gewerbe' },
    ],
    quelle: 'https://www.elcon-led.com/n/63/74/vw-werk-in-kaluga-russland-2008-2009',
  },
  {
    slug: 'benteler-kaluga-2011',
    titel: 'Betriebsstätte Benteler Automobiltechnik in Kaluga, Russland, 2011',
    kachel: 'Benteler Automobiltechnik, Kaluga',
    absaetze: [
      'Elektrotechnik für Automobilzulieferer',
    ],
    felder: [
      { label: 'Bauvorhaben', value: 'Neubau einer Betriebsstätte in Kaluga mit Lackierstraße und Presswerk neben dem bereits vorhandenen Werk' },
      { label: 'Baubeginn', value: 'April/Mai 2011' },
      { label: 'Bauzeit ELCON', value: '7 Monate' },
      { label: 'Auftraggeber', value: 'Benteler Automobiltechnik' },
      { label: 'Leistungsumfang', value: 'Im Rahmen dieses Projektes war ELCON mit den Bereichen Elektrotechnik und Netzwerktechnik sowie der Installation von Stark- und Schwachstromnetzen betraut.\nFolgende Leistungen wurden ausgeführt:\n- Elektrotechnik\n- Netzwerktechnik\n- EDV\n- Starkstromnetz und -anschlüsse\n- Schwachstromnetz und -anschlüsse\n- Materialbeschaffung\n- Logistik\n- Projektdokumentation in Russisch und Englisch' },
      { label: 'Besonderheiten', value: 'Für die Leistungserbringung stand ein Zeitraum von ca. 7 Monaten zur Verfügung.' },
    ],
    quelle: 'https://www.elcon-led.com/n/64/74/betriebsstaette-benteler-automobiltechnik-in-kaluga-2011',
  },
  {
    slug: 'ambassador-hotel-kaluga-2008',
    titel: 'Ambassador Hotel & Boardinghouse in Kaluga, Russland, 2008',
    kachel: 'Ambassador Hotel & Boardinghouse, Kaluga',
    absaetze: [
      'Auf 18.000 m² entstand in Kaluga ein riesiger Hotelkomplex mit angegliedertem Boardinghouse, Sportbar und Wellnessbereich.\nELCON war bei diesem Großprojekt mit Gebäudetechnik und elektrischen Installationen betraut.',
      'Auf einem 9.000 m² großen Grundstück wurde ein Hotel mit insgesamt 138 Zimmern in Komfort-, Premium- oder Deluxe-Standard sowie mit 2 Suiten errichtet. Die Räume verteilten sich auf 4 Geschosse mit einer Gesamtfläche von über 5.600 m².\n\nHinzu kam ein großzügiger öffentlicher Bereich mit Foyer, Restaurant, Bar und Besprechungsräumen sowie ein Fitnessbereich im EG und ca. 100 Stellplätze im Außenbereich.',
      'Auf einer Fläche von 7.500 m² entstand das dazugehörige Boardinghouse. Hier wurden 51 Zwei- und Dreizimmerwohnungen mit 38 m² bzw. 50 m² und 23 Studios mit ca. 25 m² untergebracht. Im EG waren Gemeinschaftsflächen wie z. B. Clubräume und Shops vorgesehen, dazu 67 Stellplätze im Außenbereich.',
    ],
    // TODO(Kunde): Baubeginn, Bauzeit, Auftraggeber und Generalunternehmer für das Ambassador fehlen.
    felder: [
      { label: 'Bauvorhaben', value: 'Neubau Hotel, Boardinghouse, Wellnessbereich, Sportbar' },
      { label: 'ELCON-Auftrag', value: 'Alle Gewerke aus einer Hand – von der Planung über die Inbetriebnahme bis zur Wartung' },
      { label: 'Besonderheiten', value: 'Großprojekt' },
    ],
    quelle: 'https://www.elcon-led.com/n/61/74/ambassador-hotel-und-boardinghouse-in-kaluga-russland-2008',
  },
  {
    slug: 'billa-einkaufsmaerkte-moskau',
    titel: 'BILLA Einkaufsmärkte in Moskau, Russland, 2004–2005',
    kachel: 'BILLA Einkaufsmärkte, Moskau',
    absaetze: [
      'Gemeinsam mit der russischen Holding Marta hat Rewe das BILLA-Supermarktnetz etabliert, um an insgesamt 21 Standorten im Sektor Lebensmittel-Discount in der Region Moskau präsent zu sein. ELCON war bei diesem Projekt für die Planung und für die Ausführung der gesamten Gebäudetechnik zuständig.',
      'Im Juli 2004 begann die Rewe-Gruppe, den russischen Markt zu erschließen. Im Rahmen eines Joint Ventures mit der Marta-Gruppe aus Moskau wurde eine Supermarktkette in der Russischen Föderation aufgebaut. Die beiden Unternehmen haben gemeinsam eine halbe Milliarde Dollar in dieses Projekt investiert. Es wurden 21 BILLA-Supermärkte eröffnet. Die Märkte boten auf Verkaufsflächen von bis zu 2.500 Quadratmetern ein umfassendes Lebensmittelsortiment. Gerade für die qualitative Nahversorgung der Bevölkerung rechnete sich Rewe für den BILLA-Supermarkt gute Zukunftschancen im wachsenden Wettbewerb mit anderen Vertriebsformaten sowie nationalen und internationalen Konkurrenten auf dem russischen Markt aus.',
    ],
    // TODO(Kunde): Bauzeit und Generalunternehmer für BILLA fehlen.
    felder: [
      { label: 'Projekt', value: 'BILLA Einkaufsmärkte in der Region Moskau' },
      { label: 'Beschreibung', value: 'Aufbau eines Supermarktnetzes mit 21 Standorten im Lebensmittelhandel' },
      { label: 'Zeitraum', value: '2004–2005' },
      { label: 'Bauherr', value: 'Joint Venture der Rewe-Gruppe und der Marta-Holding, Moskau' },
      { label: 'ELCON-Auftrag', value: 'Planung und Ausführung der gesamten Gebäudetechnik' },
      { label: 'Besonderheiten', value: '21 Märkte mit Verkaufsflächen von bis zu 2.500 m²' },
    ],
    quelle: 'https://www.elcon-led.com/n/54/74/billa-einkaufsmaerkte-moskau',
  },
  {
    slug: 'schubbeize-lipetsk-2006',
    titel: 'Schubbeize – NLMK in Lipetsk, Russland, 2006',
    kachel: 'Schubbeize NLMK, Lipetsk',
    absaetze: [
      'Elektrotechnische Anlagen für eine Schubbeize in Lipetsk, Russland.',
    ],
    // TODO(Kunde): Auftraggeber und Generalunternehmer für die Schubbeize fehlen.
    felder: [
      { label: 'Projekt', value: 'Schubbeize – NLMK in Lipetsk' },
      { label: 'Beschreibung', value: 'Die Schubbeizanlage wurde auf dem Werksgelände des Metallurgischen Kombinats Novolipetsk (NLMK) in Lipetsk, Russland, errichtet. Das NLMK zählt zu den bedeutenden Stahlproduzenten Russlands und ist auf die Herstellung und Verarbeitung von Stahlprodukten spezialisiert.' },
      { label: 'Projektvolumen', value: 'ca. 360.000 €' },
      { label: 'Baubeginn', value: 'Oktober 2006' },
      { label: 'Bauzeit', value: 'lt. Bauzeitenplan bis März 2007' },
      { label: 'ELCON-Auftrag', value: 'Installation der Mittelspannung, Trafos, Schaltschränke sowie der gesamten Elektrotechnik' },
      { label: 'Montagedauer', value: 'ca. 6 Monate' },
      { label: 'Besonderheiten', value: 'Der Betrieb der anderen Anlagenteile lief weiter und durfte nicht gestört werden.' },
    ],
    quelle: 'https://www.elcon-led.com/n/59/74/schubbeize-in-lipetsk-russland-2006',
  },
  {
    slug: 'ziegelwerk-kiprewo-2006',
    titel: 'Ziegelwerk in Kiprewo, Russland, 2006',
    kachel: 'Ziegelwerk, Kiprewo',
    absaetze: [
      'Für das neue Ziegelwerk von Wienerberger in Kiprewo plante und realisierte ELCON die Elektroversorgung.',
    ],
    // TODO(Kunde): Generalunternehmer für das Ziegelwerk fehlt.
    felder: [
      { label: 'Beschreibung', value: 'Neubau einer Anlage zur Ziegelproduktion' },
      { label: 'Projektvolumen', value: '40 Mio Euro' },
      { label: 'ELCON-Anteil', value: '13,5 Mio Euro' },
      { label: 'Baubeginn', value: 'April 2006' },
      { label: 'Bauzeit', value: '2 Jahre' },
      { label: 'Auftraggeber', value: 'Fa. Wienerberger' },
      { label: 'ELCON-Auftrag', value: 'Planung und Ausführung von Elektroversorgung inklusive Trafostation und Beleuchtung' },
      { label: 'Montagedauer', value: '8 Monate' },
    ],
    quelle: 'https://www.elcon-led.com/n/57/74/ziegelwerk-in-kiprewo-russland-2006',
  },
  {
    slug: 'villa-benilux-2006',
    titel: 'Villa Benelux in Moskau, Russland, 2006',
    kachel: 'Villa Benelux, Moskau',
    absaetze: [
      'Für den Neubau der Villa Benelux in Moskau übernahm ELCON als Generalunternehmer die Planung der gesamten Haustechnik.',
    ],
    // TODO(Kunde): Baubeginn und Bauzeit für die Villa Benelux fehlen.
    felder: [
      { label: 'Projekt', value: 'Villa Benelux' },
      { label: 'Beschreibung', value: 'Neubau einer repräsentativen Villa mit einer Poollandschaft, Arena und ca. 1.600 m² Wohnfläche' },
      { label: 'Auftraggeber', value: 'Elit-Stroj' },
      { label: 'Generalunternehmer', value: 'ELCON' },
      { label: 'ELCON-Auftrag', value: 'Komplette Planung der gesamten Haustechnik inkl. Schwachstrom, Schwimmbadtechnik und der gesamten Regenwasserentwässerung auf dem Gelände mit tiefen Schächten' },
      { label: 'Besonderheiten', value: 'Da es in diesem Wohngebiet einen Mangel an Elektroenergie gab, plante ELCON ein Blockheizkraftwerk und eine Steuerung ein, die den Energieverbrauch optimiert. Es wurden Energiesparleuchten und Geräte mit einem hohen Wirkungsgrad und langer Lebensdauer eingebaut.' },
    ],
    // Foto der Siedlung „Benelux“ vom Kunden geliefert (451 × 177 px).
    bilder: ['villa-benelux-siedlung.jpg'],
    quelle: 'https://www.elcon-led.com/n/56/74/villa-benilux-2006',
  },
  {
    slug: 'villa-rubljowskoje-chaussee-moskau-2005',
    titel: 'Villa Rubljowskoje Chaussee in Moskau, Russland, 2005',
    kachel: 'Luxusvilla in Barwicha, Moskau',
    absaetze: [
      'Neubau einer privaten Villa an der Rubljowskoje Chaussee in Moskau.',
    ],
    felder: [
      { label: 'Projekt', value: 'Private Villa' },
      { label: 'Beschreibung', value: 'Neubau' },
      { label: 'Projekt-Volumen', value: 'ca. 10 Mio Euro\nElcon Anteil 1,2 Mio Euro' },
      { label: 'Baubeginn', value: 'September 2005' },
      { label: 'Bauzeit', value: '2 Jahre' },
      { label: 'Auftraggeber', value: 'Elit-Stroj' },
      { label: 'Generalunternehmer', value: 'Elit-Stroj' },
      { label: 'ELCON-Auftrag', value: 'Planung und Ausführung aller technischen Anlagen' },
      { label: 'Montagedauer', value: '12 Monate' },
    ],
    // Fotos vom Kunden geliefert; TODO(Kunde): Nutzungsrechte bestätigen (Wasserzeichen).
    bilder: ['villa-rubljowskoje-halle.jpg', 'villa-rubljowskoje-wohnbereich.jpg'],
    quelle: 'https://www.elcon-led.com/n/53/74/villa-rublowskoe-schosse-moskau-2005',
  },
  {
    slug: 'interorto-jerewan-1991',
    titel: 'Deutsches Prothesenzentrum „Interorto“ in Jerewan, Armenien, 1991–1992',
    kachel: 'Deutsches Prothesenzentrum „Interorto“, Jerewan',
    absaetze: [
      'Das Deutsche Prothesenzentrum „Interorto“ in Jerewan wurde 1991–1992 unter Beteiligung deutscher Bau- und Ingenieurunternehmen im Rahmen des deutschen humanitären und technischen Hilfsprogramms nach dem Erdbeben von Spitak (1988) errichtet.',
    ],
    felder: [
      { label: 'Projekt', value: 'Deutsches Prothesenzentrum „Interorto“ in Jerewan, Armenien' },
      { label: 'Baubeginn', value: 'Februar 1991' },
      { label: 'Bauzeit', value: '15 Monate (Eröffnung 1992)' },
      { label: 'Gebäudefläche', value: '1.200 m²' },
      { label: 'Finanzierungsvolumen', value: '12 Mio. DM' },
      { label: 'Auftraggeber', value: 'Bautech' },
      { label: 'Generalunternehmer', value: 'STREIF Zweckbau AG (Weinsheim)' },
      { label: 'ELCON-Auftrag', value: 'Elektrotechnische Anlagen' },
      { label: 'Besonderheiten', value: 'Bau unter Energiekrise, Transportblockade und Ausnahmezustand in der Region' },
    ],
    // Angaben vom Kunden geliefert, keine Projektseite auf der bisherigen Website.
    quelle: '',
  },
  {
    slug: 'reha-zentrum-dedenevo-1993',
    titel: 'Reha-Zentrum in Dedenewo, Region Moskau, Russland, 1993',
    kachel: 'Reha-Zentrum für Kinder, Dedenewo',
    absaetze: [
      'Rehabilitationszentrum für Kinder, das Anfang der 1990er-Jahre unter Beteiligung von CARE International errichtet wurde.',
    ],
    // TODO(Kunde): Baubeginn, Bauzeit, Generalunternehmer und Montagedauer für Dedenewo fehlen.
    felder: [
      { label: 'Projekt', value: 'Rehabilitationszentrum für Kinder in Dedenewo, Region Moskau' },
      { label: 'Beschreibung', value: 'Komplex aus elf Gebäuden inkl. therapeutischem Schwimmbad' },
      { label: 'Auftraggeber', value: 'CARE International' },
      { label: 'ELCON-Auftrag', value: 'Elektrotechnische Anlagen und Kommunikationstechnik' },
    ],
    // Angaben vom Kunden geliefert, keine Projektseite auf der bisherigen Website.
    quelle: '',
  },
  {
    slug: 'oesterreichische-botschaft-moskau-2026',
    titel: 'Österreichische Botschaft in Moskau, Russland, 2026',
    kachel: 'Österreichische Botschaft, Moskau',
    absaetze: [
      'Wartung der Stromversorgungs- und Brandmeldetechnik der Österreichischen Botschaft in Moskau. Der Auftrag umfasst die technische Betreuung der unterbrechungsfreien Stromversorgung, der Spannungsstabilisierung, des Notstromaggregats und der Brandmeldeanlage.',
      'Die regelmäßige Betreuung dieser Anlagen dient dem Erhalt ihrer Betriebsbereitschaft und unterstützt eine zuverlässige Stromversorgung sowie die Brandüberwachung im Botschaftsgebäude.',
    ],
    felder: [
      { label: 'Projekt', value: 'Österreichische Botschaft in Moskau' },
      { label: 'Beschreibung', value: 'Wartung der unterbrechungsfreien Stromversorgung, Spannungsstabilisierung, Notstromversorgung und Brandmeldeanlage' },
      { label: 'Vertragsjahr', value: '2026' },
      { label: 'Auftraggeber', value: 'Österreichische Botschaft in Moskau' },
      { label: 'ELCON-Auftrag', value: 'Betreuung zentraler Anlagen für Stromversorgung und Brandschutz in einem diplomatischen Gebäude; Wartung des Notstromaggregats einschließlich der vereinbarten Verbrauchsmaterialien' },
    ],
    // Angaben vom Kunden geliefert, keine Projektseite auf der bisherigen Website.
    quelle: '',
  },
  {
    slug: 'schweizer-botschaft-moskau-instandhaltung',
    titel: 'Schweizer Botschaft in Moskau, Russland – Instandhaltung der Gebäudetechnik',
    kachel: 'Schweizer Botschaft, Moskau – Instandhaltung',
    absaetze: [
      'Wartung und Inspektion der Heizungs-, Klima-, Lüftungs- und Sanitäranlagen sowie der Elektrotechnik und der Sprinklertechnik der Schweizer Botschaft in Moskau. Grundlage des Auftrags ist ein Instandhaltungsprogramm mit festgelegten Prüf- und Wartungsarbeiten für die einzelnen Anlagengruppen.',
      'Der Leistungsumfang von ELCON umfasst die Kontrolle und Pflege der Lüftungs- und Kälteanlagen, der Wärmeversorgung sowie der Warmwasserbereitung und Sanitärtechnik. Dazu gehören Funktions- und Dichtheitsprüfungen, Reinigungsarbeiten, Filterwechsel nach Bedarf sowie die Überprüfung der zugehörigen Pumpen, Antriebe, Sensoren und Steuerungen.',
      'Ein weiterer Schwerpunkt liegt auf den Brandschutzeinrichtungen. Das Wartungsprogramm umfasst die Prüfung der Brandschutzklappen, Sprinkleranlagen und Hydranten einschließlich ihrer Alarmierungs- und Überwachungsfunktionen. Die regelmäßige Instandhaltung unterstützt die Betriebsbereitschaft der Gebäudetechnik und den sicheren Betrieb des Botschaftsgebäudes.',
    ],
    felder: [
      { label: 'Projekt', value: 'Schweizer Botschaft in Moskau' },
      { label: 'Beschreibung', value: 'Instandhaltung der Heizungs-, Klima-, Lüftungs- und Sanitärtechnik, der Elektro- und MSR-Technik sowie der Sprinkleranlagen' },
      { label: 'Auftraggeber', value: 'Schweizer Botschaft in Moskau' },
      { label: 'ELCON-Auftrag', value: 'Wartung, Inspektion und Funktionsprüfung der haustechnischen Anlagen einschließlich zugehöriger Steuerungs- und Regelungstechnik; Prüfung von Brandschutzklappen, Sprinkleranlagen und Hydranten' },
      { label: 'Besonderheiten', value: 'Gewerkeübergreifendes Instandhaltungsprogramm mit anlagenspezifischen Wartungsintervallen; Kontrolle von Betriebsparametern, Schutzfunktionen und des Wiederanlaufs nach Stromausfall' },
    ],
    // Angaben vom Kunden geliefert, keine Projektseite auf der bisherigen Website.
    // TODO(Kunde): Vertragsjahr bzw. Beginn der Instandhaltung fehlt.
    quelle: '',
  },
  {
    slug: 'salcos-salzgitter-flachstahl-2025',
    titel: 'SALCOS – Umbau der Stahlproduktion in Salzgitter, Deutschland, 2025–2026',
    kachel: 'Salzgitter Flachstahl, SALCOS',
    absaetze: [
      'Mit dem Programm SALCOS stellt die Salzgitter AG ihre Stahlproduktion schrittweise auf eine CO₂-arme Herstellung um. Dabei sollen kohlebasierte Hochöfen durch Anlagen ersetzt werden, die Eisenerz zunehmend mithilfe von Wasserstoff verarbeiten. Anschließend wird das gewonnene Eisen gemeinsam mit Stahlschrott in elektrisch betriebenen Öfen eingeschmolzen. Nach vollständiger Umsetzung soll die neue Produktionsweise rund 95 Prozent der direkten CO₂-Emissionen der primären Stahlherstellung einsparen können.',
      'Die erste Ausbaustufe umfasst eine Anlage zur Wasserstofferzeugung, eine Direktreduktionsanlage zur Eisengewinnung und einen Elektrolichtbogenofen. Damit sollen jährlich rund zwei Millionen Tonnen CO₂-armer Rohstahl hergestellt werden können.',
      'Im Auftrag von Electra M&E Polska wurde ELCON mit dem Projektcontrolling, der Überwachung der technischen Planung und der Baubegleitung für Teilbereiche der neuen Elektrostahlproduktion beauftragt. Die Leistungen unterstützen den Auftraggeber bei der Umsetzung des Bauvorhabens und verbinden die fachliche Begleitung der Planung mit der Betreuung der Bauausführung.',
    ],
    felder: [
      { label: 'Projekt', value: 'SALCOS – Umstellung der Stahlproduktion bei Salzgitter Flachstahl' },
      { label: 'Standort', value: 'Salzgitter, Deutschland' },
      { label: 'Beschreibung', value: 'Technische Projektbegleitung im Rahmen des Aufbaus der CO₂-armen Stahlproduktion' },
      { label: 'Beauftragter Leistungszeitraum', value: 'Juni 2025 bis Mai 2026' },
      { label: 'Auftraggeber', value: 'Electra M&E Polska Sp. z o.o.' },
      { label: 'ELCON-Auftrag', value: 'Projektcontrolling, Überwachung der technischen Planung und Baubegleitung für Teilbereiche der Elektrostahlproduktion' },
      { label: 'Besonderheiten', value: 'Mitwirkung am industriellen Umbau eines bestehenden Stahlstandorts; Begleitung der Planung und Bauausführung für neue Produktionsanlagen' },
    ],
    // Angaben vom Kunden geliefert, keine Projektseite auf der bisherigen Website.
    quelle: '',
  },
  {
    slug: 'batteriezellenwerk-salzgiga-salzgitter-2024',
    titel: 'Batteriezellenwerk SalzGiga und Batterie-Testzentrum in Salzgitter, Deutschland, 2024–2026',
    kachel: 'Batteriezellenwerk SalzGiga, Salzgitter',
    absaetze: [
      'Mit SalzGiga hat die Volkswagen-Tochter PowerCo in Salzgitter eine Fabrik für Batteriezellen aufgebaut, die im Dezember 2025 die ersten eigenen Einheitszellen produzierte. Die erste Ausbaustufe ist auf eine jährliche Produktionskapazität von bis zu 20 Gigawattstunden ausgelegt – ausreichend für rund 250.000 Elektrofahrzeuge, abhängig von der Batteriegröße. Gleichzeitig dient Salzgitter als Leitwerk für weitere PowerCo-Zellfabriken in Spanien und Kanada.',
      'Im Auftrag von Electra M&E Polska wurde ELCON mit dem Projektcontrolling, der Überwachung der technischen Planung und der Baubegleitung am Standort Salzgitter beauftragt. Die Leistungen umfassen Teilprojekte des Batteriezellenwerks sowie die Heizungs- und Kältetechnik des Batterie-Testzentrums.',
      'Ein Schwerpunkt liegt auf der fachlichen Begleitung der technischen Infrastruktur. ELCON unterstützt den Auftraggeber von der Planung bis zur Bauausführung und begleitet die Umsetzung über mehrere Projektphasen hinweg. Zum Auftragsumfang gehört auch die Fortführung der Projektbetreuung während der verlängerten Bauzeit des Batteriezellenwerks.',
    ],
    felder: [
      { label: 'Projekt', value: 'Batteriezellenwerk SalzGiga und Batterie-Testzentrum, Salzgitter' },
      { label: 'Beschreibung', value: 'Technische Projektbegleitung für die Batteriezellfertigung und die Heizungs- und Kälteversorgung des Testzentrums' },
      { label: 'Beauftragter Leistungszeitraum', value: '2024–2026, in mehreren Projektabschnitten' },
      { label: 'Auftraggeber', value: 'Electra M&E Polska Sp. z o.o.' },
      { label: 'ELCON-Auftrag', value: 'Projektcontrolling, Überwachung der technischen Planung und Baubegleitung' },
      { label: 'Besonderheiten', value: 'Betreuung mehrerer Teilprojekte für Batterieproduktion und Batterietests; Begleitung der technischen Infrastruktur über verschiedene Planungs- und Bauphasen' },
    ],
    // Angaben vom Kunden geliefert (Quelle der Werksangaben: Volkswagen Group).
    quelle: '',
  },
  {
    slug: 'deutsches-wohnviertel-moskau-wartung',
    titel: 'Deutsches Wohnviertel inkl. Verwaltungs- und Bürogebäude in Moskau, Russland',
    kachel: 'Deutsches Wohnviertel, Moskau – Wartung',
    absaetze: [
      'Wartung und Inspektion der Brandmelde- und Sicherheitstechnik des Deutschen Wohnviertels am Prospekt Wernadskogo 103 in Moskau. Der Auftrag umfasst zwei Wohnhäuser mit 16 beziehungsweise zwölf Etagen sowie ein zweigeschossiges Verwaltungs- und Bürogebäude mit Garage.',
      'ELCON wurde mit der regelmäßigen Prüfung und Wartung der bestehenden Brandmeldeanlage sowie kleineren Instandsetzungsarbeiten beauftragt. Zum Leistungsumfang gehören die Kontrolle der Brandmelder, Meldelinien, Alarmierung und Stromversorgung sowie die Dokumentation der Prüfergebnisse. Ergänzend umfasst der Auftrag die Wartung des Meldesystems und der Videoüberwachungsanlage an der Fluchttreppe.',
      'Die Betreuung der Sicherheitstechnik erfordert eine enge Abstimmung mit der Objektverwaltung und den Bewohnern. Dabei soll die Betriebsbereitschaft der Anlagen während der Wartungsarbeiten soweit möglich erhalten bleiben.',
    ],
    felder: [
      { label: 'Projekt', value: 'Deutsches Wohnviertel am Prospekt Wernadskogo 103, Moskau' },
      { label: 'Beschreibung', value: 'Wartung und Inspektion der bestehenden Brandmeldeanlage sowie ergänzender Melde- und Videoüberwachungstechnik' },
      { label: 'Auftraggeber', value: 'Bundesrepublik Deutschland – Bundesfinanzverwaltung, vertreten durch die Bundesanstalt für Immobilienaufgaben und die R&W Living GmbH' },
      { label: 'Objektbetreiber', value: 'R&W Living GmbH Moskau' },
      { label: 'ELCON-Auftrag', value: 'Prüfung, Wartung und kleinere Instandsetzungen der Brandmeldeanlage; Wartung des Meldesystems und der Videoüberwachung an der Fluchttreppe' },
      { label: 'Besonderheiten', value: 'Betreuung mehrerer Gebäude mit unterschiedlicher Nutzung; abgestimmte Wartungstermine für bewohnte Bereiche; regelmäßige Funktionsprüfungen und Dokumentation des Anlagenzustands' },
    ],
    // Angaben vom Kunden geliefert (Korrektur der aktuellen Projekte).
    quelle: '',
  },
  {
    slug: 'nord-stream-2-wartung-2026',
    titel: 'Nord Stream 2-Pipeline – Wartung der Elektrotechnik, Russland, 2026',
    kachel: 'Nord Stream 2-Pipeline – Wartung',
    absaetze: [
      'Wartung und Inspektion der elektrotechnischen Anlagen des Pipelineprojekts Nord Stream 2. Im Mittelpunkt des Auftrags stehen die Überprüfung der elektrischen Einrichtungen sowie der Systeme zur unterbrechungsfreien Stromversorgung und Notstromversorgung.',
      'Der Leistungsumfang von ELCON umfasst die Anlageninspektion, die Funktionsprüfung der elektrischen Ausrüstung von Armaturen und Hydraulikaggregaten sowie die Kontrolle der unterbrechungsfreien Stromversorgungen. Ergänzend ist der Austausch des Dieselkraftstoffs für das Notstromaggregat vorgesehen.',
      'Für vorbeugende elektrotechnische Prüfungen sowie die Inspektion der Blindleistungskompensation und des Dieselgenerators sind spezialisierte Unternehmer eingebunden. Die Arbeiten sind in mehreren Wartungsabschnitten zwischen Juni und Dezember 2026 geplant und dienen dem Erhalt der technischen Funktionsfähigkeit der Anlagen.',
    ],
    felder: [
      { label: 'Projekt', value: 'Nord Stream 2 – Wartung der elektrotechnischen Anlagen' },
      { label: 'Beschreibung', value: 'Wartung und Inspektion der elektrischen Einrichtungen sowie der unterbrechungsfreien Stromversorgung und Notstromversorgung' },
      { label: 'Ausführungszeitraum', value: 'Juni bis Dezember 2026 gemäß vertraglichem Wartungsplan' },
      { label: 'Auftragnehmer', value: 'OOO Elcon LED, Moskau' },
      { label: 'ELCON-Auftrag', value: 'Anlageninspektionen; Funktionsprüfung der elektrischen Ausrüstung von Armaturen und Hydraulikaggregaten; Prüfung der USV-Anlagen; Austausch des Dieselkraftstoffs für das Notstromaggregat' },
      { label: 'Besonderheiten', value: 'Mehrere abgestimmte Wartungsabschnitte; Einbindung spezialisierter Unternehmer für vorbeugende elektrische Prüfungen, Blindleistungskompensation und Dieselgeneratorinspektion' },
    ],
    // Angaben vom Kunden geliefert (Korrektur der aktuellen Projekte).
    quelle: '',
  },
];

/**
 * Englische Fassung der Projekttexte, nach Slug zugeordnet.
 *
 * Bewusst getrennt von den deutschen Angaben gehalten: Slug, Bildnamen und
 * Quellenangabe gelten für beide Sprachen und stehen deshalb nur einmal oben.
 * Übersetzt wurden Titel, Fließtext und die Beschriftungen der Datenfelder;
 * Eigennamen, Beträge und Zeiträume bleiben unverändert. Die Übersetzung gibt
 * die Aussage wieder, ohne Angaben hinzuzufügen, die im Original nicht stehen.
 */
const UEBERSETZUNGEN: Record<string, ProjektdetailEn> = {
  'deutsches-wohnviertel-moskau-wartung': {
    titel: 'German residential quarter incl. administration and office building in Moscow, Russia',
    kachel: 'German residential quarter, Moscow – maintenance',
    absaetze: [
      'Maintenance and inspection of the fire alarm and security systems of the German residential quarter at 103 Prospekt Vernadskogo in Moscow. The contract covers two residential buildings with 16 and twelve storeys respectively and a two-storey administration and office building with a garage.',
      'ELCON was commissioned with the regular testing and maintenance of the existing fire alarm system and minor repair work. The scope includes checking the fire detectors, detection lines, alarm functions and power supply, and documenting the test results. The contract also covers maintenance of the signalling system and the video surveillance system at the emergency staircase.',
      'Servicing the security systems requires close coordination with the property management and the residents. The systems are to remain operational as far as possible during maintenance work.',
    ],
    felder: [
      { label: 'Project', value: 'German residential quarter at 103 Prospekt Vernadskogo, Moscow' },
      { label: 'Description', value: 'Maintenance and inspection of the existing fire alarm system and supplementary signalling and video surveillance systems' },
      { label: 'Client', value: 'Federal Republic of Germany – Federal Finance Administration, represented by the Institute for Federal Real Estate (BImA) and R&W Living GmbH' },
      { label: 'Property operator', value: 'R&W Living GmbH Moscow' },
      { label: 'ELCON scope', value: 'Testing, maintenance and minor repairs of the fire alarm system; maintenance of the signalling system and the video surveillance at the emergency staircase' },
      { label: 'Special features', value: 'Servicing several buildings with different uses; coordinated maintenance appointments for occupied areas; regular functional tests and documentation of the system condition' },
    ],
  },
  'nord-stream-2-wartung-2026': {
    titel: 'Nord Stream 2 pipeline – maintenance of the electrical systems, Russia, 2026',
    kachel: 'Nord Stream 2 pipeline – maintenance',
    absaetze: [
      'Maintenance and inspection of the electrical installations of the Nord Stream 2 pipeline project. The contract focuses on checking the electrical equipment and the uninterruptible and emergency power supply systems.',
      'ELCON’s scope comprises plant inspection, functional testing of the electrical equipment of valves and hydraulic units, and checking the uninterruptible power supplies. Replacing the diesel fuel for the emergency generator is also planned.',
      'Specialised contractors are involved for preventive electrical tests and for inspecting the reactive power compensation and the diesel generator. The work is scheduled in several maintenance phases between June and December 2026 and serves to maintain the technical functionality of the installations.',
    ],
    felder: [
      { label: 'Project', value: 'Nord Stream 2 – maintenance of the electrical installations' },
      { label: 'Description', value: 'Maintenance and inspection of the electrical equipment and the uninterruptible and emergency power supply' },
      { label: 'Period', value: 'June to December 2026 according to the contractual maintenance schedule' },
      { label: 'Contractor', value: 'OOO Elcon LED, Moscow' },
      { label: 'ELCON scope', value: 'Plant inspections; functional testing of the electrical equipment of valves and hydraulic units; testing of the UPS units; replacement of the diesel fuel for the emergency generator' },
      { label: 'Special features', value: 'Several coordinated maintenance phases; involvement of specialised contractors for preventive electrical tests, reactive power compensation and diesel generator inspection' },
    ],
  },
  'batteriezellenwerk-salzgiga-salzgitter-2024': {
    titel: 'SalzGiga battery cell plant and battery test centre in Salzgitter, Germany, 2024–2026',
    kachel: 'SalzGiga battery cell plant, Salzgitter',
    absaetze: [
      'With SalzGiga, the Volkswagen subsidiary PowerCo has built a battery cell factory in Salzgitter, which produced its first own unified cells in December 2025. The first expansion stage is designed for an annual production capacity of up to 20 gigawatt hours – enough for around 250,000 electric vehicles, depending on battery size. Salzgitter also serves as the lead plant for further PowerCo cell factories in Spain and Canada.',
      'On behalf of Electra M&E Polska, ELCON was commissioned with project controlling, monitoring of the technical design and construction supervision at the Salzgitter site. The services cover sub-projects of the battery cell plant as well as the heating and refrigeration systems of the battery test centre.',
      'One focus is the technical support of the infrastructure. ELCON supports the client from design through to construction and accompanies implementation across several project phases. The scope also includes continuing project support during the extended construction period of the battery cell plant.',
    ],
    felder: [
      { label: 'Project', value: 'SalzGiga battery cell plant and battery test centre, Salzgitter' },
      { label: 'Description', value: 'Technical project support for battery cell production and for the heating and cooling supply of the test centre' },
      { label: 'Contracted service period', value: '2024–2026, in several project phases' },
      { label: 'Client', value: 'Electra M&E Polska Sp. z o.o.' },
      { label: 'ELCON scope', value: 'Project controlling, monitoring of the technical design and construction supervision' },
      { label: 'Special features', value: 'Support for several sub-projects for battery production and battery testing; technical infrastructure support across various design and construction phases' },
    ],
  },
  'salcos-salzgitter-flachstahl-2025': {
    titel: 'SALCOS – transformation of steel production in Salzgitter, Germany, 2025–2026',
    kachel: 'Salzgitter Flachstahl, SALCOS',
    absaetze: [
      'With the SALCOS programme, Salzgitter AG is gradually converting its steel production to low-CO₂ manufacturing. Coal-based blast furnaces are to be replaced by plants that increasingly process iron ore using hydrogen. The iron obtained is then melted down together with steel scrap in electrically powered furnaces. Once fully implemented, the new production method is expected to save around 95 per cent of the direct CO₂ emissions of primary steelmaking.',
      'The first expansion stage comprises a hydrogen production plant, a direct reduction plant for iron production and an electric arc furnace. These are intended to produce around two million tonnes of low-CO₂ crude steel per year.',
      'On behalf of Electra M&E Polska, ELCON was commissioned with project controlling, monitoring of the technical design and construction supervision for parts of the new electric steel production. These services support the client in implementing the construction project and combine technical support during design with supervision of construction.',
    ],
    felder: [
      { label: 'Project', value: 'SALCOS – transformation of steel production at Salzgitter Flachstahl' },
      { label: 'Location', value: 'Salzgitter, Germany' },
      { label: 'Description', value: 'Technical project support for the build-up of low-CO₂ steel production' },
      { label: 'Contracted service period', value: 'June 2025 to May 2026' },
      { label: 'Client', value: 'Electra M&E Polska Sp. z o.o.' },
      { label: 'ELCON scope', value: 'Project controlling, monitoring of the technical design and construction supervision for parts of the electric steel production' },
      { label: 'Special features', value: 'Involvement in the industrial transformation of an existing steel site; support for design and construction of new production plants' },
    ],
  },
  'schweizer-botschaft-moskau-instandhaltung': {
    titel: 'Swiss Embassy in Moscow, Russia – maintenance of building services',
    kachel: 'Swiss Embassy, Moscow – maintenance',
    absaetze: [
      'Maintenance and inspection of the heating, air-conditioning, ventilation and plumbing systems as well as the electrical systems and the sprinkler systems at the Swiss Embassy in Moscow. The contract is based on a maintenance programme with defined inspection and servicing tasks for each group of systems.',
      'ELCON’s scope covers the checking and upkeep of the ventilation and refrigeration systems, the heat supply, and the hot-water and plumbing systems. This includes functional and leak tests, cleaning, filter changes as required and the inspection of the associated pumps, actuators, sensors and controls.',
      'A further focus is on the fire protection equipment. The maintenance programme includes testing the fire dampers, sprinkler systems and hydrants, including their alarm and monitoring functions. Regular maintenance supports the operational readiness of the building services and the safe operation of the embassy building.',
    ],
    felder: [
      { label: 'Project', value: 'Swiss Embassy in Moscow' },
      { label: 'Description', value: 'Maintenance of the heating, air-conditioning, ventilation and plumbing systems, the electrical and BMS systems and the sprinkler systems' },
      { label: 'Client', value: 'Swiss Embassy in Moscow' },
      { label: 'ELCON scope', value: 'Maintenance, inspection and functional testing of the building services systems including the associated control systems; testing of fire dampers, sprinkler systems and hydrants' },
      { label: 'Special features', value: 'Cross-trade maintenance programme with system-specific service intervals; checks of operating parameters, protective functions and restart after power failure' },
    ],
  },
  'oesterreichische-botschaft-moskau-2026': {
    titel: 'Austrian Embassy in Moscow, Russia, 2026',
    kachel: 'Austrian Embassy, Moscow',
    absaetze: [
      'Maintenance of the power supply and fire alarm systems at the Austrian Embassy in Moscow. The contract covers the technical servicing of the uninterruptible power supply, the voltage stabilisation, the emergency generator and the fire alarm system.',
      'Regular servicing keeps these systems ready for operation and supports a reliable power supply and fire monitoring in the embassy building.',
    ],
    felder: [
      { label: 'Project', value: 'Austrian Embassy in Moscow' },
      { label: 'Description', value: 'Maintenance of the uninterruptible power supply, voltage stabilisation, emergency power supply and fire alarm system' },
      { label: 'Contract year', value: '2026' },
      { label: 'Client', value: 'Austrian Embassy in Moscow' },
      { label: 'ELCON scope', value: 'Servicing of key power supply and fire protection systems in a diplomatic building; maintenance of the emergency generator including the agreed consumables' },
    ],
  },
  'nord-stream-2011': {
    titel: 'Nord Stream 1 pipeline, 2010–2012',
    kachel: 'Nord Stream 1 pipeline, Baltic Sea',
    absaetze: [
      'During construction of the Nord Stream 1 pipeline from Russia to Germany, ELCON was entrusted with laying special cables and connecting all measuring points and devices, among other tasks. Commissioning and start-up were also part of the contract. Decades of experience with projects in the Russian Federation proved a considerable advantage here.',
      'The Nord Stream 1 pipeline is a gas pipeline consisting of two strings, each around 1,230 kilometres long, running along the bed of the Baltic Sea. The route runs from Portovaya Bay near Vyborg, Russia, to the German Baltic coast at Lubmin near Greifswald, Mecklenburg-Western Pomerania, and connected the European Union directly with some of the world’s largest natural gas reserves in Russia.',
    ],
    felder: [
      { label: 'Project', value: 'Gas pipeline from Vyborg, Russia, to Greifswald, Germany' },
      { label: 'Client', value: 'Nord Stream AG' },
      { label: 'Scope of work', value: 'ELCON was commissioned with the electrical works on this project.\nThe following services were carried out:\n- laying the conduits for the cables\n- laying 170 km of steel-armoured cable\n- laying and connection of cables and components in explosion-proof design\n- connection of all measuring points\n- connection of all devices\n- commissioning\n- start-up' },
      { label: 'Staff', value: '160 ELCON employees and 4 ELCON project managers were deployed on this project.' },
      { label: 'Special features', value: 'A period of approximately 7 months was available for delivery. The work was carried out in shifts, 24 hours a day, 7 days a week.' },
    ],
  },
  'nord-stream-2-seit-2018': {
    titel: 'Nord Stream 2 pipeline, from 2018',
    kachel: 'Nord Stream 2 pipeline, Baltic Sea',
    absaetze: [
      'ELCON supplied electrical engineering for the gas pipeline project “Nord Stream 2”.',
      'As on the Nord Stream 1 pipeline in 2011, ELCON was also involved in the construction of the Nord Stream 2 pipeline.',
      'Decades of experience with projects in the Russian Federation, together with the work on the Nord Stream 1 project, were a considerable advantage here.',
      'ELCON is currently carrying out ongoing maintenance work on the Nord Stream 2 pipeline.',
      'The Nord Stream 2 pipeline is a gas pipeline consisting of two strings, each around 1,230 kilometres long, running along the bed of the Baltic Sea. The route runs from Ust-Luga, Russia, to the German Baltic coast at Lubmin near Greifswald, Mecklenburg-Western Pomerania, and here too was intended to connect the European Union directly with some of the world’s largest natural gas reserves in Russia.',
    ],
    // TODO(Kunde): siehe deutsche Fassung – Bauzeit, Auftraggeber, Generalunternehmer, Montagedauer fehlen.
    felder: [
      { label: 'Project', value: 'Gas pipeline from Ust-Luga, Russia, to Lubmin, Germany' },
      { label: 'Start of construction', value: '2018' },
      { label: 'ELCON scope', value: 'Laying special cables and connecting all measuring points and devices, among other tasks' },
    ],
  },
  'nord-stream-wartung-seit-2012': {
    titel: 'Nord Stream 1 pipeline – servicing and maintenance, 2012–2023',
    kachel: 'Nord Stream 1 pipeline, maintenance',
    absaetze: [
      'From 2012 to 2023, ELCON was responsible for servicing and maintaining the installations of the Nord Stream 1 pipeline.',
      'During construction of the pipeline, ELCON had been entrusted with laying special cables, designing and installing electrical systems and connecting electrical measuring points and devices. The pipeline was successfully put into operation in November 2011.',
    ],
    felder: [
      { label: 'Project', value: 'Nord Stream 1 pipeline, Baltic Sea' },
      { label: 'Description', value: 'Servicing and maintenance of the pipeline installations' },
      { label: 'Period', value: '2012–2023' },
      { label: 'ELCON scope', value: 'Servicing and maintenance of the electrical installations, measuring points and devices' },
      { label: 'Special features', value: 'Follow-on contract to ELCON’s involvement in building the pipeline (commissioned November 2011)' },
    ],
  },
  'deutsche-botschaft-kiew-2005': {
    titel: 'German Embassy in Kyiv, Ukraine, 2005',
    kachel: 'German Embassy, Kyiv',
    absaetze: [
      'Following the events of 11 September 2001, the security concepts of German diplomatic missions worldwide were revised and extended.\nAs part of this, ELCON modernised the electrical installations, building services and security systems at the German Embassy in Kyiv to current standards.',
    ],
    felder: [
      { label: 'Project', value: 'German Embassy in Kyiv' },
      { label: 'Description', value: 'New security building for the visa section' },
      { label: 'Start of construction', value: '2005' },
      { label: 'Construction period', value: 'approx. 6 months' },
      { label: 'Client', value: 'German Federal Foreign Office' },
      { label: 'General contractor', value: 'Bautech' },
      { label: 'ELCON scope', value: 'All electrical, mechanical and security systems' },
      { label: 'Special features', value: 'In a confined space, ELCON created a very high security standard and implemented it within a short time, without disrupting ongoing operations.' },
    ],
  },
  'brauerei-susyndar-almaty-2003': {
    titel: 'Susyndar Brewery in Almaty, Kazakhstan, 2003',
    kachel: 'Susyndar Brewery, Almaty',
    absaetze: [
      'ELCON was responsible for the electrical design for the Susyndar Brewery in Almaty, Kazakhstan.',
    ],
    felder: [
      { label: 'Project', value: 'Susyndar Brewery in Almaty, Kazakhstan' },
      { label: 'Start of construction', value: 'January 2003' },
      { label: 'Client', value: 'Huppmann' },
      { label: 'General contractor', value: 'Huppmann' },
      { label: 'ELCON scope', value: 'Electrical design' },
      { label: 'Special features', value: 'The brewery could not be shut down. Production continued throughout.' },
    ],
  },
  'schweizer-botschaft-kiew-2005': {
    titel: 'Swiss Embassy in Kyiv, Ukraine, 2005',
    kachel: 'Swiss Embassy, Kyiv',
    absaetze: [
      'As technical main contractor, ELCON equipped the Swiss Embassy in Kyiv with new electrical and mechanical services.',
    ],
    felder: [
      { label: 'Project', value: 'Swiss Embassy in Kyiv' },
      { label: 'Description', value: 'All electrical and mechanical services (heating, air conditioning, ventilation, plumbing) were newly installed. All installations were carried out to the latest standard in building services engineering.' },
      { label: 'Start of construction', value: 'September 2005' },
      { label: 'Construction period', value: '11 months' },
      { label: 'Client', value: 'Swiss Confederation' },
      { label: 'General contractor', value: 'Lei AG' },
      { label: 'ELCON scope', value: 'All building services as technical main contractor' },
      { label: 'Installation period', value: '8 months' },
      { label: 'Special features', value: 'An old detached building was completely refurbished and brought up to a high technical standard, with a security airlock, visa section, embassy and ambassador’s residence. ELCON also supplied all mechanical services components.' },
    ],
  },
  'porsche-zentrum-moskau-2006': {
    titel: 'Porsche Centre in Moscow, Russia, 2006',
    kachel: 'Porsche Centre, Moscow',
    absaetze: [
      'Generous exhibition areas, a sophisticated showroom and prestigious fittings were the hallmarks of the Porsche car centre in Moscow. ELCON was responsible here for delivering the complete building services.',
    ],
    felder: [
      { label: 'Project', value: 'Porsche Centre in Moscow, Russia' },
      { label: 'Description', value: 'New Porsche car centre in Moscow' },
      { label: 'Project volume', value: 'approx. 10 million euros\nELCON share 3.5 million euros' },
      { label: 'Start of construction', value: 'May 2006' },
      { label: 'Construction period', value: '12 months' },
      { label: 'Client', value: 'Unger Stahlbau' },
      { label: 'General contractor', value: 'Unger Stahlbau' },
      { label: 'ELCON scope', value: 'Delivery of the building services' },
      { label: 'Installation period', value: '12 months' },
    ],
  },
  'general-motors-hauptquartier-moskau-2008': {
    titel: 'General Motors headquarters in Moscow, Russia, 2008',
    kachel: 'General Motors headquarters, Moscow',
    absaetze: [
      'Complete fit-out of the 9th and 10th floors of the North Tower, with a usable area of approximately 4,500 m².',
      'The new headquarters was handed over to General Motors on the agreed date.',
    ],
    felder: [
      { label: 'Project', value: 'General Motors headquarters in the North Tower, Moscow City, Moscow' },
      { label: 'Construction period', value: '3 months' },
      { label: 'Client', value: 'General Motors Auto' },
      { label: 'Construction volume', value: '4.5 million euros' },
      { label: 'Scope of work', value: 'This project created the new General Motors headquarters, with high-quality office units in the new International Business Center in the Moscow City district.\nThe following services were carried out:\n- drywall construction and suspended ceilings\n- raised flooring\n- painting and plastering\n- internal doors, glass partitions and fitted furniture\n- electrical installations\n- ventilation systems\n- air conditioning\n- sanitary installations\n- solar shading\n- fire alarm system\n- gas extinguishing systems' },
      { label: 'Special features', value: 'A period of 3 months was available for delivery. Because of the short construction time, the work was carried out in shifts around the clock. At peak times, up to 175 workers were active on the project.' },
    ],
  },
  'selgros-einkaufsmaerkte-2008': {
    titel: 'Selgros Cash & Carry stores in Russia, 2008',
    kachel: 'Selgros Cash & Carry, Russia',
    absaetze: [
      'For SELGROS Cash & Carry, Russia was a vast market with a great deal of potential. The first SELGROS store opened as early as December 2008 in Kotelniki near Moscow, and numerous further stores in various cities followed.',
      'As a building services contractor active in Russia for many years, ELCON planned, engineered and installed the building services for the new stores in Moscow, Tula, Kazan (Republic of Tatarstan), Ryazan, Volgograd and Rostov-on-Don.',
    ],
    felder: [
      { label: 'Project', value: 'Selgros Cash & Carry stores in Russia' },
      { label: 'Description', value: 'Building services for new cash and carry stores' },
      { label: 'Locations', value: 'Moscow (Kotelniki), Tula, Kazan (Republic of Tatarstan), Ryazan, Volgograd, Rostov-on-Don' },
      { label: 'First store opened', value: 'December 2008, Kotelniki near Moscow' },
      { label: 'ELCON scope', value: 'Planning, engineering and installation of the building services' },
    ],
  },
  'schweizer-konsulat-st-petersburg-2006': {
    titel: 'Swiss Consulate in St Petersburg, Russia, 2006',
    kachel: 'Swiss Consulate, St Petersburg',
    absaetze: [
      'For the Swiss Consulate in St Petersburg, ELCON renewed the electrical installations of an old building.',
    ],
    felder: [
      { label: 'Project', value: 'Swiss Consulate in St Petersburg' },
      { label: 'Start of construction', value: 'March 2006' },
      { label: 'Construction period', value: 'March to July 2006' },
      { label: 'Client', value: 'Swiss Confederation' },
      { label: 'General contractor', value: 'Lei AG' },
      { label: 'ELCON scope', value: 'All security systems, lighting, switches, socket outlets, IT infrastructure, airlock control and more' },
      { label: 'Installation period', value: 'approx. 3 months' },
      { label: 'Special features', value: 'All electrical installations in an old building were completely renewed within a very short time.' },
    ],
  },
  'schweizer-botschaft-moskau-2005': {
    titel: 'Swiss Embassy in Moscow, Russia, 2005',
    kachel: 'Swiss Embassy, Moscow',
    absaetze: [
      'ELCON was involved in the refurbishment of the visa section of the Swiss Embassy in Moscow.',
    ],
    felder: [
      { label: 'Project', value: 'Swiss Embassy in Moscow' },
      { label: 'Description', value: 'Refurbishment of the visa section' },
      { label: 'Project volume', value: 'approx. 600,000 euros\nELCON share 100,000 euros' },
      { label: 'Start of construction', value: 'June 2005' },
      { label: 'Construction period', value: '5 months' },
      { label: 'Client', value: 'Lei AG' },
      { label: 'General contractor', value: 'Lei AG' },
      { label: 'ELCON scope', value: 'Design and delivery of the electrical installations and the computer network' },
      { label: 'Installation period', value: '5 months' },
    ],
  },
  'continental-automotive-kaluga-2011': {
    titel: 'Continental Automotive Systems Rus production facilities in Kaluga, Russia, 2011',
    kachel: 'Continental Automotive Systems Rus, Kaluga',
    absaetze: [
      'At its Kaluga automotive production site, Continental invested in expanding facilities that mainly produced engine control units, but also components for fuel supply and injection systems. On this project, ELCON was entrusted with wide-ranging tasks in construction management, technical servicing, maintenance, repair and renewal.',
    ],
    felder: [
      { label: 'Project', value: 'Expansion, refurbishment and maintenance of the production facilities' },
      { label: 'Client', value: 'Continental Automotive Systems Rus' },
      { label: 'Scope of work', value: 'On this project, in addition to the works carried out in the individual trades, ELCON took on construction management for all building measures.\nThe following services were carried out:\n- turnkey services for all of the areas listed\n- construction management for all building measures (e.g. windows, doors, painting and wall works)\n\nWorks carried out in the following areas:\n- heating systems\n- air conditioning\n- ventilation systems\n- sanitary installations, bathrooms, tiling\n- electrical engineering\n- network technology\n- IT installations with raised flooring, servers, hardware, software\n- installation of cleanroom workstations\n- purification and softening of the water for circuit board production\n- 90% of materials procured from Germany\n- logistics\n- multilingual project documentation' },
      { label: 'Special features', value: 'Installing the cleanroom workstations and treating the water for circuit board production called for specialist knowledge and specialist equipment.' },
    ],
  },
  'vw-werk-kaluga-2008': {
    titel: 'Volkswagen plant in Kaluga, Russia, 2008–2009',
    kachel: 'Volkswagen plant, Kaluga',
    absaetze: [
      'Kaluga lies in the centre of the European part of Russia, around 160 kilometres south-west of Moscow. It is regarded as an important research and industrial city and is the seat of the Kaluga regional government. The new Volkswagen plant was built here in two construction phases; ELCON was commissioned with the telecommunications and data installations.',
    ],
    felder: [
      { label: 'Project', value: 'New assembly and production plant in Kaluga, Russia’s emerging automotive centre.\nPlanned annual capacity from 2009: up to 150,000 vehicles. Through Volkswagen’s co-investment in the service and supplier industries, a total of around 10,000 new jobs were to be created.' },
      { label: 'Description', value: 'Telecommunications and data installations at the Volkswagen plant in Kaluga, “Grabtsevo” technology park' },
      { label: 'Project volume', value: 'more than 500 million euros, of which approx. 3 million euros was the ELCON contract' },
      { label: 'ELCON start on site', value: 'March 2008' },
      { label: 'Construction period', value: '2 construction phases – until December 2009' },
      { label: 'Client', value: 'Volkswagen Russia' },
      { label: 'General contractor', value: 'Volkswagen' },
      { label: 'ELCON scope', value: 'Delivery of telecommunications and data installations\n- complete installation of the server rooms\n- air conditioning of the server rooms' },
      { label: 'Specialists involved', value: '3' },
      { label: 'Fitters involved', value: '35' },
      { label: 'Category', value: 'Industry/commerce' },
    ],
  },
  'benteler-kaluga-2011': {
    titel: 'Benteler Automobiltechnik production site in Kaluga, Russia, 2011',
    kachel: 'Benteler Automobiltechnik, Kaluga',
    absaetze: [
      'Electrical engineering for an automotive supplier',
    ],
    felder: [
      { label: 'Project', value: 'New production site in Kaluga with a paint line and press shop, next to the existing plant' },
      { label: 'Start of construction', value: 'April/May 2011' },
      { label: 'ELCON construction period', value: '7 months' },
      { label: 'Client', value: 'Benteler Automobiltechnik' },
      { label: 'Scope of work', value: 'On this project, ELCON was entrusted with electrical engineering and network technology as well as the installation of power and extra-low-voltage networks.\nThe following services were carried out:\n- electrical engineering\n- network technology\n- IT installations\n- power network and connections\n- extra-low-voltage network and connections\n- materials procurement\n- logistics\n- project documentation in Russian and English' },
      { label: 'Special features', value: 'A period of approximately 7 months was available for delivery.' },
    ],
  },
  'ambassador-hotel-kaluga-2008': {
    titel: 'Ambassador Hotel & Boarding House in Kaluga, Russia, 2008',
    kachel: 'Ambassador Hotel & Boarding House, Kaluga',
    absaetze: [
      'A large hotel complex with an adjoining boarding house, sports bar and wellness area was built in Kaluga on 18,000 m².\nOn this major project, ELCON was entrusted with the building services and the electrical installations.',
      'On a 9,000 m² site, a hotel was built with a total of 138 rooms in comfort, premium and deluxe categories, plus 2 suites. The rooms were spread across 4 storeys with a total area of more than 5,600 m².\n\nAdded to this was a generous public area with a foyer, restaurant, bar and meeting rooms, as well as a fitness area on the ground floor and around 100 parking spaces outside.',
      'The associated boarding house was built on an area of 7,500 m². It housed 51 two- and three-room apartments of 38 m² and 50 m² respectively, and 23 studios of approximately 25 m². Communal areas such as club rooms and shops were planned for the ground floor, along with 67 parking spaces outside.',
    ],
    felder: [
      { label: 'Project', value: 'New hotel, boarding house, wellness area, sports bar' },
      { label: 'ELCON scope', value: 'All trades from a single source – from planning through commissioning to maintenance' },
      { label: 'Special features', value: 'Major project' },
    ],
  },
  'billa-einkaufsmaerkte-moskau': {
    titel: 'BILLA supermarkets in Moscow, Russia, 2004–2005',
    kachel: 'BILLA supermarkets, Moscow',
    absaetze: [
      'Together with the Russian holding company Marta, Rewe established the BILLA supermarket network in order to be present at a total of 21 locations in the food discount sector in the Moscow region. On this project, ELCON was responsible for the design and delivery of all building services.',
      'In July 2004, the Rewe Group began opening up the Russian market. A supermarket chain was built up in the Russian Federation as part of a joint venture with the Marta Group of Moscow. The two companies jointly invested half a billion dollars in this project. Twenty-one BILLA supermarkets were opened. The stores offered a comprehensive range of food on sales areas of up to 2,500 square metres. Rewe saw good prospects for the BILLA supermarket format, particularly in quality local food supply, amid growing competition with other retail formats and with national and international competitors on the Russian market.',
    ],
    felder: [
      { label: 'Project', value: 'BILLA supermarkets in the Moscow region' },
      { label: 'Description', value: 'Development of a supermarket network with 21 locations in food retail' },
      { label: 'Period', value: '2004–2005' },
      { label: 'Developer', value: 'Joint venture of the Rewe Group and the Marta Group, Moscow' },
      { label: 'ELCON scope', value: 'Design and delivery of all building services' },
      { label: 'Special features', value: '21 stores with sales areas of up to 2,500 m²' },
    ],
  },
  'schubbeize-lipetsk-2006': {
    titel: 'Push-pull pickling line – NLMK in Lipetsk, Russia, 2006',
    kachel: 'Pickling line NLMK, Lipetsk',
    absaetze: [
      'Electrical installations for a push-pull pickling line in Lipetsk, Russia.',
    ],
    felder: [
      { label: 'Project', value: 'Push-pull pickling line – NLMK in Lipetsk' },
      { label: 'Description', value: 'The push-pull pickling line was built on the premises of the Novolipetsk Metallurgical Combine (NLMK) in Lipetsk, Russia. NLMK is one of Russia’s major steel producers and specialises in the manufacture and processing of steel products.' },
      { label: 'Project volume', value: 'approx. €360,000' },
      { label: 'Start of construction', value: 'October 2006' },
      { label: 'Construction period', value: 'until March 2007 as per the construction schedule' },
      { label: 'ELCON scope', value: 'Installation of the medium-voltage equipment, transformers and control cabinets, plus all electrical engineering' },
      { label: 'Installation period', value: 'approx. 6 months' },
      { label: 'Special features', value: 'The other parts of the plant remained in operation and could not be disrupted.' },
    ],
  },
  'ziegelwerk-kiprewo-2006': {
    titel: 'Brickworks in Kiprevo, Russia, 2006',
    kachel: 'Brickworks, Kiprevo',
    absaetze: [
      'For the new Wienerberger brickworks in Kiprevo, ELCON designed and delivered the power supply.',
    ],
    felder: [
      { label: 'Description', value: 'New brick production plant' },
      { label: 'Project volume', value: '40 million euros' },
      { label: 'ELCON share', value: '13.5 million euros' },
      { label: 'Start of construction', value: 'April 2006' },
      { label: 'Construction period', value: '2 years' },
      { label: 'Client', value: 'Wienerberger' },
      { label: 'ELCON scope', value: 'Design and delivery of the power supply including the transformer station and lighting' },
      { label: 'Installation period', value: '8 months' },
    ],
  },
  'villa-benilux-2006': {
    titel: 'Villa Benelux in Moscow, Russia, 2006',
    kachel: 'Villa Benelux, Moscow',
    absaetze: [
      'For the new Villa Benelux in Moscow, ELCON acted as general contractor and designed all building services.',
    ],
    felder: [
      { label: 'Project', value: 'Villa Benelux' },
      { label: 'Description', value: 'New prestigious villa with a pool landscape, arena and approximately 1,600 m² of living space' },
      { label: 'Client', value: 'Elit-Stroj' },
      { label: 'General contractor', value: 'ELCON' },
      { label: 'ELCON scope', value: 'Complete design of all building services including extra-low-voltage systems, swimming pool technology and the entire rainwater drainage system across the site, with deep shafts' },
      { label: 'Special features', value: 'As there was a shortage of electrical power in this residential area, ELCON designed in a combined heat and power unit and a control system that optimises energy consumption. Energy-saving luminaires and appliances with high efficiency and a long service life were installed.' },
    ],
  },
  'villa-rubljowskoje-chaussee-moskau-2005': {
    titel: 'Villa on Rublyovskoye Shosse in Moscow, Russia, 2005',
    kachel: 'Luxury villa in Barvikha, Moscow',
    absaetze: [
      'New private villa on Rublyovskoye Shosse in Moscow.',
    ],
    felder: [
      { label: 'Project', value: 'Private villa' },
      { label: 'Description', value: 'New build' },
      { label: 'Project volume', value: 'approx. 10 million euros\nELCON share 1.2 million euros' },
      { label: 'Start of construction', value: 'September 2005' },
      { label: 'Construction period', value: '2 years' },
      { label: 'Client', value: 'Elit-Stroj' },
      { label: 'General contractor', value: 'Elit-Stroj' },
      { label: 'ELCON scope', value: 'Design and delivery of all technical installations' },
      { label: 'Installation period', value: '12 months' },
    ],
  },
  'interorto-jerewan-1991': {
    titel: 'German Prosthetics Centre “Interorto” in Yerevan, Armenia, 1991–1992',
    kachel: 'German Prosthetics Centre “Interorto”, Yerevan',
    absaetze: [
      'The German Prosthetics Centre “Interorto” in Yerevan was built in 1991–1992 with the participation of German construction and engineering companies as part of the German humanitarian and technical aid programme following the Spitak earthquake (1988).',
    ],
    felder: [
      { label: 'Project', value: 'German Prosthetics Centre “Interorto” in Yerevan, Armenia' },
      { label: 'Start of construction', value: 'February 1991' },
      { label: 'Construction period', value: '15 months (opened in 1992)' },
      { label: 'Floor area', value: '1,200 m²' },
      { label: 'Financing volume', value: 'DM 12 million' },
      { label: 'Client', value: 'Bautech' },
      { label: 'General contractor', value: 'STREIF Zweckbau AG (Weinsheim)' },
      { label: 'ELCON scope', value: 'Electrical installations' },
      { label: 'Special features', value: 'Construction amid an energy crisis, a transport blockade and a state of emergency in the region' },
    ],
  },
  'reha-zentrum-dedenevo-1993': {
    titel: 'Rehabilitation centre in Dedenevo, Moscow Region, Russia, 1993',
    kachel: 'Rehabilitation centre for children, Dedenevo',
    absaetze: [
      'Rehabilitation centre for children, built in the early 1990s with the participation of CARE International.',
    ],
    felder: [
      { label: 'Project', value: 'Rehabilitation centre for children in Dedenevo, Moscow Region' },
      { label: 'Description', value: 'Complex of eleven buildings including a therapeutic swimming pool' },
      { label: 'Client', value: 'CARE International' },
      { label: 'ELCON scope', value: 'Electrical installations and communications technology' },
    ],
  },
};

/**
 * Datenfelder, die nicht auf der Website erscheinen.
 *
 * Auftragswerte und Projektvolumen bleiben in den Quelldaten erhalten — sie
 * stammen von den Projektseiten der bisherigen Website und sind Teil des
 * Archivs —, werden aber nicht ausgegeben. Gefiltert wird über die
 * Feldbezeichnung, weil die Vorlage sie uneinheitlich schreibt:
 * „Projektvolumen", „Projekt-Volumen", „Bauvolumen", „ELCON-Anteil" und die
 * englischen Entsprechungen.
 */
const VERBORGENE_FELDER = [
  'projektvolumen', 'projekt-volumen', 'bauvolumen', 'elcon-anteil',
  'project volume', 'construction volume', 'elcon share',
];

const sichtbar = (felder: Projektfeld[]): Projektfeld[] =>
  felder.filter((f) => !VERBORGENE_FELDER.includes(f.label.trim().toLowerCase()));

/**
 * Deutsche Angaben mit ihrer englischen Fassung zusammengeführt.
 *
 * Fehlt eine Übersetzung, bleibt `en` leer; die Seiten fallen dann
 * sichtbar auf den deutschen Text zurück.
 */
export const PROJEKTDETAILS: Projektdetail[] = PROJEKTE.map((p) => ({
  ...p,
  felder: sichtbar(p.felder),
  en: UEBERSETZUNGEN[p.slug]
    ? { ...UEBERSETZUNGEN[p.slug], felder: sichtbar(UEBERSETZUNGEN[p.slug].felder) }
    : undefined,
}));
