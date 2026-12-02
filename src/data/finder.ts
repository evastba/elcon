/**
 * Datenbasis des Leistungsfinders.
 *
 * Der Finder führt in drei Schritten zu einer Einordnung des Vorhabens und
 * übergibt das Ergebnis an das Anfrageformular. Die Zuordnung der
 * Referenzprojekte verweist auf Einträge in src/data/projekte.ts; die Slugs
 * müssen dort existieren, sonst entstehen tote Links.
 *
 * Beschriftungen stehen in beiden Sprachen nebeneinander (`label`/`labelEn`),
 * damit Zuordnung und Slugs nur einmal gepflegt werden müssen: Eine zweite,
 * englische Liste würde bei jeder Änderung auseinanderlaufen.
 */

export interface Projektart {
  id: string;
  label: string;
  labelEn: string;
  beschreibung: string;
  beschreibungEn: string;
}

export interface Gewerk {
  id: string;
  label: string;
  labelEn: string;
  beschreibung: string;
  beschreibungEn: string;
  /** Muss einem Eintrag im Auswahlfeld "Leistungsbereich" des Formulars entsprechen. */
  leistungsbereich: string;
  /** Passende Referenzen, als Slug aus PROJEKTDETAILS. */
  projekte: string[];
}

export interface Phase {
  id: string;
  label: string;
  labelEn: string;
  beschreibung: string;
  beschreibungEn: string;
}

export const PROJEKTARTEN: Projektart[] = [
  {
    id: 'neubau',
    label: 'Neubau',
    labelEn: 'New build',
    beschreibung: 'Gebäude entsteht neu, Technik wird von Grund auf geplant.',
    beschreibungEn: 'A new building, with all services designed from scratch.',
  },
  {
    id: 'umbau',
    label: 'Umbau im laufenden Betrieb',
    labelEn: 'Conversion during ongoing operation',
    beschreibung: 'Produktion oder Nutzung geht weiter, Arbeiten müssen sich einfügen.',
    beschreibungEn: 'Production or occupancy continues; the work has to fit around it.',
  },
  {
    id: 'sanierung',
    label: 'Sanierung im Bestand',
    labelEn: 'Refurbishment of an existing building',
    beschreibung: 'Vorhandene Anlagen werden erneuert oder ertüchtigt.',
    beschreibungEn: 'Existing installations are renewed or upgraded.',
  },
  {
    id: 'betrieb',
    label: 'Wartung & Betrieb',
    labelEn: 'Maintenance & operation',
    beschreibung: 'Bestehende Anlagen sollen dauerhaft betreut werden.',
    beschreibungEn: 'Existing installations are to be looked after on a long-term basis.',
  },
];

export const GEWERKE: Gewerk[] = [
  /* Reihenfolge und Bezeichnungen wie die einheitliche Leistungsliste auf der
     Leistungsseite und in der Fußzeile (1–9), danach „Alle Gewerke“. Die
     Beschreibungen sind aus den Texten der Leistungsseite und der
     Anlagentechnik abgeleitet. */
  {
    id: 'elektro',
    label: 'Elektrotechnik',
    labelEn: 'Electrical engineering',
    beschreibung: 'Von der Mittelspannung bis zur Steckdose, inklusive Trafos und Schaltanlagen.',
    beschreibungEn: 'From medium voltage to the socket outlet, including transformers and switchgear.',
    leistungsbereich: 'Elektrotechnik',
    projekte: ['nord-stream-2011', 'vw-werk-kaluga-2008', 'continental-automotive-kaluga-2011'],
  },
  {
    id: 'hkls',
    label: 'Heizung, Klima, Lüftung, Sanitär',
    labelEn: 'Heating, air conditioning, ventilation, plumbing',
    beschreibung: 'Versorgungstechnik aller Gewerke, geplant und montiert aus einer Hand.',
    beschreibungEn: 'Mechanical services across all trades, designed and installed from a single source.',
    leistungsbereich: 'Heizung, Klima, Lüftung, Sanitär',
    projekte: ['schweizer-botschaft-moskau-instandhaltung', 'ambassador-hotel-kaluga-2008', 'selgros-einkaufsmaerkte-2008'],
  },
  {
    id: 'kommunikation',
    label: 'Kommunikationstechnik',
    labelEn: 'Communications technology',
    beschreibung: 'Telefon-, Interkom-, Personenruf- und Lautsprecheranlagen sowie Empfangsanlagen.',
    beschreibungEn: 'Telephone, intercom, paging and public address systems as well as reception systems.',
    leistungsbereich: 'Kommunikationstechnik',
    projekte: ['reha-zentrum-dedenevo-1993', 'schweizer-botschaft-moskau-2005', 'general-motors-hauptquartier-moskau-2008'],
  },
  {
    id: 'beleuchtung',
    label: 'Beleuchtungstechnik',
    labelEn: 'Lighting technology',
    beschreibung: 'Innen-, Außen- und Straßenbeleuchtung, Effektbeleuchtung und Ausleuchtung industrieller Anlagen.',
    beschreibungEn: 'Interior, exterior and street lighting, effect lighting and illumination of industrial plants.',
    leistungsbereich: 'Beleuchtungstechnik',
    // TODO(Kunde): Referenzprojekte mit Schwerpunkt Beleuchtung benennen.
    projekte: [],
  },
  {
    id: 'brandschutz',
    label: 'Brandschutz & Sicherheitstechnik',
    labelEn: 'Fire protection & security systems',
    beschreibung: 'Brandmelde-, Alarm- und Zutrittstechnik, abgestimmt mit den Behörden.',
    beschreibungEn: 'Fire detection, alarm and access control, coordinated with the authorities.',
    leistungsbereich: 'Brandschutz & Sicherheitstechnik',
    projekte: ['oesterreichische-botschaft-moskau-2026', 'schweizer-botschaft-moskau-instandhaltung', 'deutsche-botschaft-kiew-2005'],
  },
  {
    id: 'projektmanagement',
    label: 'Projektmanagement & Consulting',
    labelEn: 'Project management & consulting',
    beschreibung: 'Projektierung, Koordination der Gewerke und Abstimmung mit den Aufsichtsbehörden.',
    beschreibungEn: 'Project engineering, coordination of the trades and liaison with the supervisory authorities.',
    leistungsbereich: 'Projektmanagement & Consulting',
    projekte: ['salcos-salzgitter-flachstahl-2025', 'batteriezellenwerk-salzgiga-salzgitter-2024', 'ambassador-hotel-kaluga-2008'],
  },
  {
    id: 'netzwerk',
    label: 'Netzwerktechnik & IT',
    labelEn: 'Network technology & IT',
    beschreibung: 'Strukturierte Verkabelung, Lichtwellenleiter, lokale Netzwerke und aktive Netzwerkkomponenten.',
    beschreibungEn: 'Structured cabling, fibre optics, local area networks and active network components.',
    leistungsbereich: 'Netzwerktechnik & IT',
    projekte: ['vw-werk-kaluga-2008', 'schweizer-botschaft-moskau-2005', 'general-motors-hauptquartier-moskau-2008'],
  },
  {
    id: 'msr',
    label: 'MSR & Gebäudeautomation',
    labelEn: 'Instrumentation & building automation',
    beschreibung: 'Mess-, Steuer- und Regeltechnik sowie Gebäudeautomation.',
    beschreibungEn: 'Measurement and control technology as well as building automation.',
    leistungsbereich: 'MSR & Gebäudeautomation',
    projekte: ['brauerei-susyndar-almaty-2003', 'schweizer-botschaft-moskau-instandhaltung'],
  },
  {
    id: 'wartung',
    label: 'Wartung',
    labelEn: 'Maintenance',
    beschreibung: 'Wartung, Instandhaltung und Reparatur – wir begleiten Anlagen ein Leben lang.',
    beschreibungEn: 'Servicing, maintenance and repair — we look after installations for their whole life.',
    leistungsbereich: 'Wartung',
    projekte: ['nord-stream-2-seit-2018', 'oesterreichische-botschaft-moskau-2026', 'schweizer-botschaft-moskau-instandhaltung'],
  },
  {
    id: 'alles',
    label: 'Alle Gewerke gebündelt',
    labelEn: 'All trades bundled together',
    beschreibung: 'Ein Vertrag, ein Ansprechpartner – ELCON übernimmt als Generalunternehmer.',
    beschreibungEn: 'One contract, one contact — ELCON takes it on as main contractor.',
    leistungsbereich: 'Alle Gewerke',
    projekte: ['nord-stream-2011', 'porsche-zentrum-moskau-2006', 'ambassador-hotel-kaluga-2008'],
  },
];

export const PHASEN: Phase[] = [
  {
    id: 'idee',
    label: 'Erste Idee',
    labelEn: 'First idea',
    beschreibung: 'Das Vorhaben nimmt Gestalt an, Zahlen stehen noch nicht fest.',
    beschreibungEn: 'The project is taking shape; the figures are not yet fixed.',
  },
  {
    id: 'planung',
    label: 'Planung läuft',
    labelEn: 'Design under way',
    beschreibung: 'Es gibt Pläne oder eine Vorplanung, Details werden geklärt.',
    beschreibungEn: 'Drawings or a preliminary design exist; the details are being settled.',
  },
  {
    id: 'ausschreibung',
    label: 'Ausschreibung liegt vor',
    labelEn: 'Tender documents available',
    beschreibung: 'Leistungsverzeichnis ist fertig, ein Angebot wird benötigt.',
    beschreibungEn: 'The bill of quantities is complete and a quotation is required.',
  },
];
