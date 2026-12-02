/**
 * Zentrale Referenzverwaltung.
 *
 * Diese Datei ist die einzige Quelle für Projektreferenzen, Kundenlogos und
 * Referenzschreiben. Die Projektübersicht, die Logo-Laufschrift und das
 * Referenzband lesen daraus; im Markup steht nichts mehr doppelt.
 *
 * Zwei Dinge werden hier bewusst getrennt geführt:
 *
 *  - `verifiziert` sagt, ob die inhaltliche Angabe geprüft wurde.
 *  - `status`, `logoFreigabe` und `textFreigabe` sagen, ob veröffentlicht
 *    werden darf.
 *
 * Beides ist nicht dasselbe: Eine Angabe kann inhaltlich stimmen und trotzdem
 * ohne Freigabe des Kunden nicht auf die Website gehören.
 *
 * Der Bestand steht auf Entscheidung des Auftraggebers auf `verified` und
 * `freigegeben`: Dieselben Referenzen, Logos und Schreiben sind bereits auf
 * www.elcon-led.com veröffentlicht. Das ist eine Entscheidung des
 * Auftraggebers, kein markenrechtlicher Nachweis — die Einzelprüfung der
 * Logo- und Schreibenfreigaben steht weiterhin in LIVEGANG_CHECKLISTE.md.
 * Neue Einträge beginnen bei `pending` und `offen`.
 *
 * FREIGABEN PFLEGEN: ausschließlich in dieser Datei, in den Feldern `status`,
 * `logoFreigabe`, `textFreigabe`, `schreibenFreigabe` und `verifiziert`.
 * Offene Punkte sind in LIVEGANG_CHECKLISTE.md aufgeführt.
 *
 * Einträge mit `status: 'do-not-publish'` werden von den Hilfsfunktionen am
 * Ende der Datei herausgefiltert und erscheinen nirgends auf der Website. Die
 * Datensätze und Bilddateien bleiben erhalten — eine fehlende Freigabe ist
 * kein Grund, Material zu löschen.
 */

/** Darf der Eintrag veröffentlicht werden? */
export type ReferenzStatus = 'verified' | 'pending' | 'do-not-publish';

/** Freigabe eines einzelnen Bestandteils. */
export type Freigabe = 'freigegeben' | 'offen' | 'abgelehnt' | 'entfaellt';

/** Aktuelle Tätigkeit oder abgeschlossenes Projekt der Unternehmenshistorie? */
export type ReferenzTyp = 'aktuell' | 'historisch' | 'unbestimmt';

/**
 * Rolle von ELCON im Projekt.
 *
 * 'unklar' ist der Regelfall im Bestand: Aus den übernommenen Texten geht
 * häufig nicht hervor, ob ELCON Hauptauftragnehmer, Nachunternehmer oder
 * ausführender Partner war. Wo die Detailseite einen Generalunternehmer
 * nennt, der nicht ELCON ist, steht 'nachunternehmer'.
 */
export type Rolle =
  | 'generalunternehmer'
  | 'technischer-gu'
  | 'nachunternehmer'
  | 'ausfuehrend'
  | 'planung'
  | 'unklar';

/** Grobe geografische Zuordnung, für Filterung und Gruppierung. */
export type Region = 'deutschland' | 'europa' | 'gus' | 'ostsee' | 'afrika' | 'unbekannt';

/** Darstellung der Kachel in der Projektübersicht. */
export type Darstellung = 'logo' | 'logo-klein' | 'logo-gross' | 'logo-doppelt' | 'text';

export interface ReferenzLogo {
  /** Dateiname in src/assets/logos. */
  datei: string;
  alt: string;
  altEn: string;
}

export interface Projektreferenz {
  id: string;
  /** Auftraggeber oder beteiligte Organisation, soweit belegt. */
  organisation: string | null;
  projektname: string;
  projektnameEn: string;
  land: string | null;
  landEn: string | null;
  ort: string | null;
  /** Ausführungszeitraum, soweit belegt. null = nicht dokumentiert. */
  zeitraum: string | null;
  /** Wortlaut des Zeitraums für die Anzeige, falls er vom reinen Jahr abweicht (z. B. „Bau ab 2018, laufende Wartung“). */
  zeitraumAnzeige?: { de: string; en: string };
  referenzTyp: ReferenzTyp;
  region: Region;
  rolle: Rolle;
  /** Gewerk für die bestehende Filterung der Übersicht. */
  kategorie: string;
  metaZeile: string;
  metaZeileEn: string;
  kurzText: string;
  kurzTextEn: string;
  darstellung: Darstellung;
  textPlatte: string | null;
  textPlatteEn: string | null;
  logos: ReferenzLogo[];
  /** Kleine Fußnote mit Sternchen hinter der Jahreszahl (Kachel und Detailseite). */
  fussnote?: { de: string; en: string };
  /** Foto statt Logo bzw. Textplatte (Datei in src/assets/projekte), mit Bildbeschreibung je Sprache. */
  kachelbild?: { datei: string; alt: string; altEn: string };
  /** Slug der Detailseite in src/data/projekte.ts, falls vorhanden. */
  slug: string | null;
  status: ReferenzStatus;
  verifiziert: boolean;
  logoFreigabe: Freigabe;
  textFreigabe: Freigabe;
  hervorgehoben: boolean;
  /**
   * Feste Position in der Projektübersicht, 1 = ganz vorn.
   *
   * Ohne diese Angabe entscheidet die Reihenfolge in der Datei, welche
   * Projekte in der ersten Reihe stehen. Festgesetzt werden kann auch eine
   * historische Referenz: Sie rückt dann nach vorn, behält aber ihre
   * Einstufung und steht nicht unter der Überschrift der historischen Gruppe.
   */
  reihenfolge?: number;
  /**
   * Position im Startseitenabschnitt „Aktuelle Projekte“, 1 = ganz vorn.
   *
   * Gilt nur zusammen mit `hervorgehoben: true`. `startseitenReferenzen`
   * sortiert danach; Einträge ohne Angabe stehen hinten.
   */
  startseitenPosition?: number;
  /**
   * Abweichender Kartentext nur für die Startseite.
   *
   * Für Einträge, die in der Projektübersicht anders beschrieben werden als
   * auf der Startseite (z. B. Nord Stream 2: Übersicht = Projekthistorie,
   * Startseite = laufende Wartung). Die Startseitenkomponente nimmt
   * `startseitenText ?? kurzText` (je Sprache entsprechend En). Wird wie
   * `kurzText` per set:html ausgegeben.
   */
  /** Abweichender Titel auf der Startseite (Nord Stream 2: „– Wartung“). */
  startseitenTitel?: string;
  startseitenTitelEn?: string;
  startseitenText?: string;
  startseitenTextEn?: string;
  /**
   * Eintrag erscheint ausschließlich auf der Startseite.
   *
   * Für laufende Projekte, deren historische Vorgänger bereits in der
   * Projektübersicht stehen (z. B. Deutsches Wohnviertel Moskau): Ohne diese
   * Markierung stünden sie dort doppelt. `sichtbareReferenzen` und damit
   * `referenzenNachTyp` lassen solche Einträge weg; `startseitenReferenzen`
   * berücksichtigt sie.
   */
  nurStartseite?: boolean;
  /** Steht in der Projektübersicht ganz am Ende, unabhängig vom Jahr. */
  amEnde?: boolean;
  /** Woher die Angaben stammen. */
  quelle: string | null;
}

export const PROJEKTREFERENZEN: Projektreferenz[] = [
  {
    id: 'audi-werk-ingolstadt-umbau',
    organisation: 'Audi AG',
    projektname: 'Audi-Werk, Ingolstadt',
    projektnameEn: 'Audi plant, Ingolstadt',
    land: 'Deutschland',
    landEn: 'Germany',
    ort: 'Ingolstadt',
    zeitraum: '2024–2025',
    referenzTyp: 'unbestimmt',
    region: 'deutschland',
    rolle: 'unklar',
    kategorie: 'elektro',
    metaZeile: 'Deutschland · Elektrotechnik',
    metaZeileEn: 'Germany · Electrical engineering',
    kurzText: 'Elektrotechnische Umbaumaßnahmen im laufenden Fertigungsbetrieb am Audi-Standort Ingolstadt.',
    kurzTextEn: 'Electrical conversion works carried out during ongoing production at the Audi site in Ingolstadt.',
    darstellung: 'logo',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'audi.png', alt: 'Audi Logo', altEn: 'Audi logo' }],
    slug: null,
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    /* Auf Weisung des Auftraggebers aus den Startseitenkacheln genommen;
       der Eintrag bleibt in der Projektübersicht vollständig erhalten. */
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com (Kachel ohne Detailseite)',
  },
  {
    id: 'vw-werk-emden-umbau-elektrofahrzeug',
    reihenfolge: 2,
    organisation: 'Volkswagen AG',
    projektname: 'Volkswagenwerk, Emden',
    projektnameEn: 'Volkswagen plant, Emden',
    land: 'Deutschland',
    landEn: 'Germany',
    ort: 'Emden',
    zeitraum: null,
    referenzTyp: 'unbestimmt',
    region: 'deutschland',
    rolle: 'unklar',
    kategorie: 'elektro',
    metaZeile: 'Deutschland · Elektrotechnik',
    metaZeileEn: 'Germany · Electrical engineering',
    kurzText: 'Elektrotechnische Anpassungen im Zuge des Umbaus für die E-Mobilität im laufenden Betrieb.',
    kurzTextEn: 'Electrical modifications in the course of the conversion for e-mobility, carried out during ongoing operations.',
    darstellung: 'logo-klein',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'volkswagen.png', alt: 'Volkswagen Logo', altEn: 'Volkswagen logo' }],
    slug: null,
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com (Kachel ohne Detailseite)',
  },
  {
    id: 'nord-stream-2011',
    organisation: 'Nord Stream AG',
    projektname: 'Nord Stream 1-Pipeline, Ostsee',
    projektnameEn: 'Nord Stream 1 pipeline, Baltic Sea',
    land: 'Ostsee',
    landEn: 'Baltic Sea',
    ort: null,
    zeitraum: '2010–2012',
    referenzTyp: 'historisch',
    region: 'ostsee',
    rolle: 'ausfuehrend',
    kategorie: 'planung',
    metaZeile: 'Ostsee · Planung & Betrieb',
    metaZeileEn: 'Baltic Sea · Design & operation',
    kurzText: 'Verlegung von Spezialkabeln und Anschlussarbeiten für die Nord Stream 1-Pipeline.',
    kurzTextEn: 'Laying of special cables and connection works for the Nord Stream 1 pipeline.',
    darstellung: 'logo-gross',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'nordstream.png', alt: 'Nord Stream Logo', altEn: 'Nord Stream logo' }],
    slug: 'nord-stream-2011',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com',
  },
  {
    id: 'nord-stream-2-wartung-2026',
    reihenfolge: 1,
    startseitenPosition: 1,
    organisation: null,
    projektname: 'Nord Stream 2-Pipeline – Wartung',
    projektnameEn: 'Nord Stream 2 pipeline – maintenance',
    land: 'Russland',
    landEn: 'Russia',
    ort: null,
    zeitraum: '2026',
    /* Auf Weisung des Auftraggebers „bis 2026“ in der Kachel. */
    zeitraumAnzeige: { de: 'bis 2026', en: 'until 2026' },
    referenzTyp: 'aktuell',
    region: 'gus',
    rolle: 'unklar',
    kategorie: 'elektro',
    metaZeile: 'Russland · Wartung Elektrotechnik',
    metaZeileEn: 'Russia · Maintenance of electrical systems',
    kurzText: 'Wartung und Inspektion der elektrotechnischen Anlagen, der unterbrechungsfreien Stromversorgung und der Notstromversorgung.',
    kurzTextEn: 'Maintenance and inspection of the electrical installations and the uninterruptible and emergency power supply.',
    darstellung: 'logo-gross',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'nordstream2.png', alt: 'Nord Stream 2 Logo', altEn: 'Nord Stream 2 logo' }],
    slug: 'nord-stream-2-wartung-2026',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: true,
    quelle: 'Kundenkorrektur: Projektbeschreibung vom Kunden geliefert (Korrektur der aktuellen Projekte)',
  },
  {
    id: 'nord-stream-2-seit-2018',
    organisation: null,
    projektname: 'Nord Stream 2-Pipeline, Ostsee',
    projektnameEn: 'Nord Stream 2 pipeline, Baltic Sea',
    land: 'Ostsee',
    landEn: 'Baltic Sea',
    ort: null,
    zeitraum: 'ab 2018',
    /* Laufende Wartung durch ELCON (Vorgabe des Kunden): deshalb aktuell,
       nicht historisch – der Bau ab 2018 steht auf der Detailseite im
       Präteritum. */
    referenzTyp: 'aktuell',
    region: 'ostsee',
    rolle: 'unklar',
    kategorie: 'planung',
    metaZeile: 'Ostsee · Planung & Betrieb',
    metaZeileEn: 'Baltic Sea · Design & operation',
    kurzText: 'Elektrotechnik für die Nord Stream 2-Pipeline – Fortführung der Erfahrung aus dem Vorgängerprojekt.',
    kurzTextEn: 'Electrical engineering for the Nord Stream 2 pipeline — building on the experience gained on its predecessor.',
    darstellung: 'logo-gross',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'nordstream2.png', alt: 'Nord Stream 2 Logo', altEn: 'Nord Stream 2 logo' }],
    slug: 'nord-stream-2-seit-2018',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    /* Auf Weisung des Auftraggebers an prominenter Stelle. Die Einstufung
       bleibt 'historisch' – das Projekt ruht seit 2022 —, in der
       Projektübersicht steht es deshalb weiter bei den historischen
       Referenzen. */
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com',
  },
  {
    id: 'deutsche-botschaft-kiew-2005',
    organisation: 'Auswärtiges Amt',
    projektname: 'Deutsche Botschaft, Kiew',
    projektnameEn: 'German Embassy, Kyiv',
    land: 'Ukraine',
    landEn: 'Ukraine',
    ort: 'Kiew',
    zeitraum: '2005',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'nachunternehmer',
    kategorie: 'msr',
    metaZeile: 'Ukraine · Sicherheits- & Zutrittstechnik',
    metaZeileEn: 'Ukraine · Security & access control',
    kurzText: 'Gebäude- und Sicherheitstechnik für die Deutsche Botschaft in Kiew – mit erhöhten Sicherheitsanforderungen gemäß den verschärften Protokollen nach dem 11. September.',
    kurzTextEn: 'Building services and security systems for the German Embassy in Kyiv — meeting the heightened requirements of the tightened protocols introduced after 11 September.',
    darstellung: 'logo',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'auswaertiges-amt.png', alt: 'Auswärtiges Amt Logo', altEn: 'German Federal Foreign Office logo' }],
    slug: 'deutsche-botschaft-kiew-2005',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com',
  },
  {
    id: 'brauerei-susyndar-almaty-2003',
    organisation: 'Fa. Huppmann',
    projektname: 'Brauerei Susyndar, Almaty',
    projektnameEn: 'Susyndar Brewery, Almaty',
    land: 'Kasachstan',
    landEn: 'Kazakhstan',
    ort: 'Almaty',
    zeitraum: '2003',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'nachunternehmer',
    kategorie: 'hkls',
    metaZeile: 'Kasachstan · HKLS & Prozesssteuerung',
    metaZeileEn: 'Kazakhstan · HVAC & process control',
    /* Zeitraum auf Weisung des Auftraggebers 2003; die frühere Angabe
       „2003 und 2006“ und der Hinweis auf Arbeiten 2006 sind entfallen. */
    kurzText: 'Prozesssteuerung mit Siemens-SIMATIC-Technik sowie Versorgungstechnik für die Brauerei Susyndar in Almaty – umgesetzt bei laufendem Produktionsbetrieb.',
    kurzTextEn: 'Process control using Siemens SIMATIC technology and mechanical services for the Susyndar Brewery in Almaty — delivered while production continued.',
    /* Logo „Caspian Beverage Holding“ vom Kunden geliefert (SVG, als WebP
       eingebunden); das Siemens-Logo ist auf Weisung entfernt. */
    darstellung: 'logo',
    textPlatte: 'Brauerei Susyndar',
    textPlatteEn: 'Susyndar Brewery',
    logos: [{ datei: 'caspian-susyndar.webp', alt: 'Caspian Beverage Holding Logo', altEn: 'Caspian Beverage Holding logo' }],
    slug: 'brauerei-susyndar-almaty-2003',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com',
  },
  {
    id: 'vw-batteriewerk-salzgitter',
    organisation: 'Volkswagen AG',
    projektname: 'Volkswagen-Batteriewerk, Salzgitter',
    projektnameEn: 'Volkswagen battery plant, Salzgitter',
    land: 'Deutschland',
    landEn: 'Germany',
    ort: 'Salzgitter',
    zeitraum: '2024–2025',
    referenzTyp: 'unbestimmt',
    region: 'deutschland',
    rolle: 'unklar',
    kategorie: 'elektro',
    metaZeile: 'Deutschland · Elektrotechnik',
    metaZeileEn: 'Germany · Electrical engineering',
    kurzText: 'Elektrotechnische Ausrüstung im Rahmen des Aufbaus der Batteriezellfertigung am Standort Salzgitter.',
    kurzTextEn: 'Electrical equipment as part of setting up battery cell production at the Salzgitter site.',
    darstellung: 'logo-klein',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'volkswagen.png', alt: 'Volkswagen Logo', altEn: 'Volkswagen logo' }],
    slug: null,
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com (Kachel ohne Detailseite)',
  },
  /* Laufende Projekte nur für die Startseite (Kundenkorrektur). Sie stehen
     wegen `nurStartseite` nicht in der Projektübersicht, damit sie dort nicht
     doppelt neben den historischen Einträgen erscheinen. */
  {
    id: 'stahlwerk-salzgitter',
    startseitenPosition: 3,
    organisation: null,
    projektname: 'Salzgitter Flachstahl',
    projektnameEn: 'Salzgitter Flachstahl',
    land: 'Deutschland',
    landEn: 'Germany',
    ort: 'Salzgitter',
    zeitraum: '2025–2026',
    referenzTyp: 'aktuell',
    region: 'deutschland',
    rolle: 'unklar',
    kategorie: 'planung',
    metaZeile: 'Deutschland · Projektcontrolling & Baubegleitung',
    metaZeileEn: 'Germany · Project controlling & construction supervision',
    kurzText: 'SALCOS: Projektcontrolling, Überwachung der technischen Planung und Baubegleitung für Teilbereiche der neuen CO₂-armen Elektrostahlproduktion in Salzgitter.',
    kurzTextEn: 'SALCOS: project controlling, monitoring of the technical design and construction supervision for parts of the new low-CO₂ electric steel production in Salzgitter.',
    /* Bildmarke der Salzgitter AG vom Kunden geliefert (SVG, als WebP eingebunden). */
    darstellung: 'logo-klein',
    textPlatte: 'Salzgitter Flachstahl',
    textPlatteEn: 'Salzgitter Flachstahl',
    logos: [{ datei: 'salzgitter-ag.webp', alt: 'Salzgitter AG Logo', altEn: 'Salzgitter AG logo' }],
    slug: 'salcos-salzgitter-flachstahl-2025',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: true,
    quelle: 'Kundenkorrektur: Projektbeschreibung SALCOS vom Kunden geliefert',
  },
  {
    id: 'batteriezellenwerk-salzgiga-salzgitter',
    startseitenPosition: 2,
    organisation: 'Volkswagen AG',
    projektname: 'Batteriezellenwerk SalzGiga, Salzgitter',
    projektnameEn: 'SalzGiga battery cell plant, Salzgitter',
    land: 'Deutschland',
    landEn: 'Germany',
    ort: 'Salzgitter',
    zeitraum: '2024–2026',
    referenzTyp: 'aktuell',
    region: 'deutschland',
    rolle: 'unklar',
    kategorie: 'planung',
    metaZeile: 'Deutschland · Projektcontrolling & Baubegleitung',
    metaZeileEn: 'Germany · Project controlling & construction supervision',
    kurzText: 'Projektcontrolling, Überwachung der technischen Planung und Baubegleitung für das Batteriezellenwerk SalzGiga und das Batterie-Testzentrum in Salzgitter.',
    kurzTextEn: 'Project controlling, monitoring of the technical design and construction supervision for the SalzGiga battery cell plant and the battery test centre in Salzgitter.',
    darstellung: 'logo-klein',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'volkswagen.png', alt: 'Volkswagen Logo', altEn: 'Volkswagen logo' }],
    slug: 'batteriezellenwerk-salzgiga-salzgitter-2024',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: true,
    quelle: 'Kundenkorrektur: Projektbeschreibung SalzGiga vom Kunden geliefert',
  },
  {
    id: 'deutsches-wohnviertel-moskau',
    organisation: null,
    projektname: 'Deutsches Wohnviertel, Moskau – Wartung',
    projektnameEn: 'German residential quarter, Moscow – maintenance',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Moskau',
    zeitraum: null,
    referenzTyp: 'aktuell',
    region: 'gus',
    rolle: 'unklar',
    kategorie: 'msr',
    metaZeile: 'Russland · Wartung Brandmelde- & Sicherheitstechnik',
    metaZeileEn: 'Russia · Maintenance of fire alarm & security systems',
    kurzText: 'Prüfung und Wartung der Brandmeldeanlage sowie der Melde- und Videoüberwachungstechnik für zwei Wohnhäuser und ein Verwaltungs- und Bürogebäude am Prospekt Wernadskogo.',
    kurzTextEn: 'Testing and maintenance of the fire alarm system and the signalling and video surveillance systems for two residential buildings and an administration and office building on Prospekt Vernadskogo.',
    darstellung: 'logo',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'auswaertiges-amt.png', alt: 'Auswärtiges Amt Logo', altEn: 'German Federal Foreign Office logo' }],
    slug: 'deutsches-wohnviertel-moskau-wartung',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: true,
    quelle: 'Kundenkorrektur: Projektbeschreibung vom Kunden geliefert (Korrektur der aktuellen Projekte)',
  },
  {
    id: 'schweizer-botschaft-moskau-aktuell',
    reihenfolge: 3,
    organisation: null,
    projektname: 'Schweizer Botschaft, Moskau',
    projektnameEn: 'Swiss Embassy, Moscow',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Moskau',
    zeitraum: null,
    referenzTyp: 'aktuell',
    region: 'gus',
    rolle: 'unklar',
    kategorie: 'hkls',
    metaZeile: 'Russland · Instandhaltung HKLS, Elektro, MSR & Sprinkler',
    metaZeileEn: 'Russia · Maintenance of HVAC, electrical, BMS & sprinkler systems',
    kurzText: 'Wartung und Inspektion der Heizungs-, Klima-, Lüftungs- und Sanitäranlagen sowie der Elektro-, MSR- und Sprinklertechnik der Schweizer Botschaft in Moskau.',
    kurzTextEn: 'Maintenance and inspection of the heating, air-conditioning, ventilation and plumbing systems as well as the electrical, BMS and sprinkler systems at the Swiss Embassy in Moscow.',
    darstellung: 'logo-gross',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'schweiz-konsulat.png', alt: 'Schweizerische Eidgenossenschaft Logo', altEn: 'Swiss Confederation logo' }],
    slug: 'schweizer-botschaft-moskau-instandhaltung',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: true,
    quelle: 'Kundenkorrektur: laufendes Projekt; Projektbeschreibung vom Kunden geliefert',
  },
  {
    id: 'oesterreichische-botschaft-moskau',
    organisation: null,
    projektname: 'Österreichische Botschaft, Moskau',
    projektnameEn: 'Austrian Embassy, Moscow',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Moskau',
    zeitraum: '2026',
    referenzTyp: 'aktuell',
    region: 'gus',
    rolle: 'unklar',
    kategorie: 'elektro',
    metaZeile: 'Russland · Wartung Stromversorgung & Brandmeldetechnik',
    metaZeileEn: 'Russia · Maintenance of power supply & fire alarm systems',
    kurzText: 'Wartung von USV-Anlagen, Spannungsstabilisator, Notstromaggregat und Brandmeldeanlage der Österreichischen Botschaft in Moskau.',
    kurzTextEn: 'Maintenance of the UPS units, voltage stabiliser, emergency generator and fire alarm system at the Austrian Embassy in Moscow.',
    /* Logo vom Kunden geliefert (Screenshot, als WebP eingebunden: 151 × 55 px).
       TODO(Kunde): höher aufgelöste Fassung, falls vorhanden. */
    darstellung: 'logo',
    textPlatte: 'Österreichische Botschaft',
    textPlatteEn: 'Austrian Embassy',
    logos: [{ datei: 'oesterreichische-botschaft-moskau.webp', alt: 'Österreichische Botschaft Moskau Logo', altEn: 'Austrian Embassy Moscow logo' }],
    slug: 'oesterreichische-botschaft-moskau-2026',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: true,
    quelle: 'Kundenkorrektur: laufendes Projekt; Projektbeschreibung vom Kunden geliefert (2026)',
  },
  {
    id: 'vw-werk-crafter-fertigung',
    organisation: 'Volkswagen AG',
    projektname: 'Volkswagenwerk, Września',
    projektnameEn: 'Volkswagen plant, Września',
    land: 'Polen',
    landEn: 'Poland',
    ort: 'Września',
    zeitraum: null,
    referenzTyp: 'unbestimmt',
    region: 'europa',
    rolle: 'unklar',
    kategorie: 'elektro',
    metaZeile: 'Polen · Elektrotechnik',
    metaZeileEn: 'Poland · Electrical engineering',
    kurzText: 'Elektrotechnische Ausrüstung im Zuge des Werksumbaus für die Crafter-Fertigung.',
    kurzTextEn: 'Electrical equipment in the course of converting the plant for Crafter production.',
    darstellung: 'logo-klein',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'volkswagen.png', alt: 'Volkswagen Logo', altEn: 'Volkswagen logo' }],
    slug: null,
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com (Kachel ohne Detailseite)',
  },
  {
    id: 'vw-werk-poznan-caddy-fertigung',
    organisation: 'Volkswagen AG',
    projektname: 'Volkswagenwerk, Poznań',
    projektnameEn: 'Volkswagen plant, Poznań',
    land: 'Polen',
    landEn: 'Poland',
    ort: 'Poznań',
    zeitraum: null,
    referenzTyp: 'unbestimmt',
    region: 'europa',
    rolle: 'unklar',
    kategorie: 'elektro',
    metaZeile: 'Polen · Elektrotechnik',
    metaZeileEn: 'Poland · Electrical engineering',
    kurzText: 'Elektrotechnische Ausrüstung für die Caddy-Fertigung im Volkswagenwerk Poznań.',
    kurzTextEn: 'Electrical equipment for Caddy production at the Volkswagen plant in Poznań.',
    darstellung: 'logo-klein',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'volkswagen.png', alt: 'Volkswagen Logo', altEn: 'Volkswagen logo' }],
    slug: null,
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com (Kachel ohne Detailseite)',
  },
  {
    id: 'sos-kinderdorf-tansania',
    reihenfolge: 4,
    organisation: 'SOS-Kinderdorf International',
    projektname: 'SOS-Kinderdorf, Eritrea',
    projektnameEn: 'SOS Children’s Village, Eritrea',
    land: 'Tansania',
    landEn: 'Tanzania',
    ort: 'Eritrea',
    zeitraum: null,
    referenzTyp: 'unbestimmt',
    region: 'afrika',
    rolle: 'unklar',
    kategorie: 'hkls',
    metaZeile: 'Tansania · Haustechnik & Energieversorgung',
    metaZeileEn: 'Tanzania · Building services & power supply',
    kurzText: 'Sanitär-, Energie- und Gebäudetechnik für ein SOS-Kinderdorf in Ostafrika – robuste Lösungen für den Betrieb abseits stabiler Versorgungsnetze.',
    kurzTextEn: 'Plumbing, power and building services for an SOS Children’s Village in East Africa — robust solutions for operating away from reliable utility networks.',
    darstellung: 'logo-gross',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'sos-kinderdorf.png', alt: 'SOS-Kinderdorf International Logo', altEn: 'SOS Children’s Villages International logo' }],
    slug: null,
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com (Kachel ohne Detailseite)',
  },
  {
    id: 'sos-kinderdorf-aethiopien',
    organisation: 'SOS-Kinderdorf International',
    projektname: 'SOS-Kinderdorf, Äthiopien',
    projektnameEn: 'SOS Children’s Village, Ethiopia',
    land: 'Äthiopien',
    landEn: 'Ethiopia',
    ort: null,
    zeitraum: null,
    referenzTyp: 'unbestimmt',
    region: 'afrika',
    rolle: 'unklar',
    kategorie: 'hkls',
    metaZeile: 'Äthiopien · Haustechnik & Energieversorgung',
    metaZeileEn: 'Ethiopia · Building services & power supply',
    kurzText: 'Technische Gebäudeausrüstung für ein weiteres SOS-Kinderdorf in Äthiopien – Fortsetzung des sozialen Engagements in Ostafrika.',
    kurzTextEn: 'Building services engineering for a further SOS Children’s Village in Ethiopia — continuing our social commitment in East Africa.',
    darstellung: 'logo-gross',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'sos-kinderdorf.png', alt: 'SOS-Kinderdorf International Logo', altEn: 'SOS Children’s Villages International logo' }],
    slug: null,
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com (Kachel ohne Detailseite)',
  },
  {
    id: 'schweizer-botschaft-kiew-2005',
    organisation: 'Schweizerische Eidgenossenschaft',
    projektname: 'Schweizer Botschaft, Kiew',
    projektnameEn: 'Swiss Embassy, Kyiv',
    land: 'Ukraine',
    landEn: 'Ukraine',
    ort: 'Kiew',
    zeitraum: '2005',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'technischer-gu',
    kategorie: 'msr',
    metaZeile: 'Ukraine · Elektrotechnik & HKLS',
    metaZeileEn: 'Ukraine · Electrical engineering & HVAC',
    kurzText: 'Gesamte Haustechnik für die Erneuerung der Schweizer Botschaft in Kiew – termingerecht in nur 11 Monaten Bauzeit realisiert.',
    kurzTextEn: 'All building services for the refurbishment of the Swiss Embassy in Kyiv — delivered on schedule in a construction period of just 11 months.',
    darstellung: 'logo-gross',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'schweiz-konsulat.png', alt: 'Schweizerische Eidgenossenschaft Logo', altEn: 'Swiss Confederation logo' }],
    slug: 'schweizer-botschaft-kiew-2005',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com',
  },
  {
    id: 'schweizer-botschaft-republik-moldau',
    organisation: 'Schweizerische Eidgenossenschaft',
    projektname: 'Schweizer Botschaft, Chișinău',
    projektnameEn: 'Swiss Embassy, Chișinău',
    land: 'Republik Moldau',
    landEn: 'Republic of Moldova',
    ort: 'Chișinău',
    zeitraum: null,
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'unklar',
    kategorie: 'msr',
    metaZeile: 'Republik Moldau · Sicherheits- & Zutrittstechnik',
    metaZeileEn: 'Republic of Moldova · Security & access control',
    kurzText: 'Sicherheits- und Zutrittstechnik für die Schweizer Botschaft in Chișinău – Teil einer Reihe diplomatischer Projekte in Osteuropa.',
    kurzTextEn: 'Security and access control for the Swiss Embassy in Chișinău — part of a series of diplomatic projects in Eastern Europe.',
    darstellung: 'logo-gross',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'schweiz-konsulat.png', alt: 'Schweizerische Eidgenossenschaft Logo', altEn: 'Swiss Confederation logo' }],
    slug: null,
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com (Kachel ohne Detailseite)',
  },
  {
    id: 'porsche-zentrum-moskau-2006',
    organisation: 'Fa. Unger Stahlbau',
    projektname: 'Porsche Zentrum, Moskau',
    projektnameEn: 'Porsche Centre, Moscow',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Moskau',
    zeitraum: '2006',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'nachunternehmer',
    kategorie: 'elektro',
    metaZeile: 'Russland · Elektrotechnik',
    metaZeileEn: 'Russia · Electrical engineering',
    kurzText: 'Komplette Elektrotechnik für den Neubau des Porsche Zentrums in Moskau – großzügige Ausstellungsflächen, anspruchsvoller Showroom, repräsentative Ausstattung.',
    kurzTextEn: 'Complete electrical engineering for the new-build Porsche Centre in Moscow — generous exhibition areas, a sophisticated showroom and prestigious fittings.',
    darstellung: 'logo',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'porsche.png', alt: 'Porsche Logo', altEn: 'Porsche logo' }],
    slug: 'porsche-zentrum-moskau-2006',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com',
  },
  {
    id: 'general-motors-hauptquartier-moskau-2008',
    organisation: 'General Motors',
    projektname: 'Hauptverwaltung General Motors, Moskau',
    projektnameEn: 'General Motors headquarters, Moscow',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Moskau',
    zeitraum: '2008',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'unklar',
    kategorie: 'elektro',
    metaZeile: 'Russland · Innenausbau & Gebäudetechnik',
    metaZeileEn: 'Russia · Interior fit-out & building services',
    kurzText: 'Komplettausbau der 9. und 10. Etage (Nordturm) der Hauptverwaltung von General Motors – rund 4.500 m² Bürofläche mit Innenausbau, Elektro-, Lüftungs-, Klima- und Sanitärtechnik sowie Brandschutz, in nur drei Monaten.',
    kurzTextEn: 'Complete fit-out of the 9th and 10th floors (North Tower) of the General Motors headquarters — around 4,500 m² of office space including interior works, electrical, ventilation, air-conditioning and plumbing systems and fire protection, in just three months.',
    darstellung: 'logo',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'gm.png', alt: 'General Motors Logo', altEn: 'General Motors logo' }],
    slug: 'general-motors-hauptquartier-moskau-2008',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com',
  },
  {
    id: 'selgros-einkaufsmaerkte-2008',
    organisation: 'SELGROS Cash & Carry',
    projektname: 'Selgros Cash & Carry, Russland',
    projektnameEn: 'Selgros Cash & Carry, Russia',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Kotelniki und weitere Standorte',
    zeitraum: '2008',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'unklar',
    kategorie: 'hkls',
    metaZeile: 'Russland · HKLS & Elektrotechnik',
    metaZeileEn: 'Russia · HVAC & electrical engineering',
    kurzText: 'Technische Gebäudeausrüstung für neue Großmärkte in Moskau, Tula, Kasan, Rjasan, Wolgograd und Rostow am Don – beginnend mit dem ersten Markt in Kotelniki.',
    kurzTextEn: 'Building services engineering for new cash and carry stores in Moscow, Tula, Kazan, Ryazan, Volgograd and Rostov-on-Don — starting with the first store in Kotelniki.',
    darstellung: 'logo',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'selgros.png', alt: 'Selgros Logo', altEn: 'Selgros logo' }],
    slug: 'selgros-einkaufsmaerkte-2008',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com',
  },
  {
    id: 'heineken-brauerei-nischni-nowgorod',
    organisation: 'Heineken',
    projektname: 'Heineken Brauerei, Nischni Nowgorod',
    projektnameEn: 'Heineken brewery, Nizhny Novgorod',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Nischni Nowgorod',
    zeitraum: '2004',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'unklar',
    kategorie: 'hkls',
    metaZeile: 'Russland · HKLS',
    metaZeileEn: 'Russia · HVAC',
    kurzText: 'Versorgungstechnik für den Brauereistandort in Nischni Nowgorod – ausgelegt auf durchgehenden Produktionsbetrieb und hohe Prozesssicherheit.',
    kurzTextEn: 'Mechanical services for the brewery site in Nizhny Novgorod — designed for continuous production and a high degree of process reliability.',
    darstellung: 'logo',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'heineken.png', alt: 'Heineken Logo', altEn: 'Heineken logo' }],
    slug: null,
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com (Kachel ohne Detailseite)',
  },
  {
    id: 'inbev-brauerei-st-petersburg',
    organisation: 'InBev',
    projektname: 'InBev Brauerei, St. Petersburg',
    projektnameEn: 'InBev brewery, St Petersburg',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'St. Petersburg',
    zeitraum: '2006',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'unklar',
    kategorie: 'hkls',
    metaZeile: 'Russland · HKLS',
    metaZeileEn: 'Russia · HVAC',
    kurzText: 'Versorgungstechnik für einen weiteren internationalen Brauereistandort in St. Petersburg.',
    kurzTextEn: 'Mechanical services for a further international brewery site in St Petersburg.',
    darstellung: 'logo',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'inbev.png', alt: 'AB InBev Logo', altEn: 'AB InBev logo' }],
    slug: null,
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com (Kachel ohne Detailseite)',
  },
  {
    id: 'schweizer-konsulat-st-petersburg-2006',
    organisation: 'Schweizerische Eidgenossenschaft',
    projektname: 'Schweizer Konsulat, St. Petersburg',
    projektnameEn: 'Swiss Consulate, St Petersburg',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'St. Petersburg',
    zeitraum: '2006',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'nachunternehmer',
    kategorie: 'msr',
    metaZeile: 'Russland · Sicherheits- & Zutrittstechnik',
    metaZeileEn: 'Russia · Security & access control',
    kurzText: 'Sicherheits- und Elektrotechnik für das Schweizer Konsulat in St. Petersburg – Beleuchtung, Schalter und Steckdosen, IT-Infrastruktur sowie Schleusensteuerung.',
    kurzTextEn: 'Security and electrical systems for the Swiss Consulate in St Petersburg — lighting, switches and socket outlets, IT infrastructure and airlock control.',
    darstellung: 'logo-gross',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'schweiz-konsulat.png', alt: 'Schweizerische Eidgenossenschaft Logo', altEn: 'Swiss Confederation logo' }],
    slug: 'schweizer-konsulat-st-petersburg-2006',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com',
  },
  {
    id: 'schweizer-botschaft-moskau-2005',
    organisation: 'Fa. Lei AG',
    projektname: 'Schweizer Botschaft, Moskau',
    projektnameEn: 'Swiss Embassy, Moscow',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Moskau',
    zeitraum: '2005',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'nachunternehmer',
    kategorie: 'elektro',
    metaZeile: 'Russland · Elektrotechnik & IT',
    metaZeileEn: 'Russia · Electrical engineering & IT',
    kurzText: 'Elektrotechnik und IT-Infrastruktur für die Renovierung des Visaamts der Schweizer Botschaft in Moskau – im selben Jahr wie das Kiewer Botschaftsprojekt.',
    kurzTextEn: 'Electrical engineering and IT infrastructure for the refurbishment of the visa section at the Swiss Embassy in Moscow — in the same year as the Kyiv embassy project.',
    darstellung: 'logo-gross',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'schweiz-konsulat.png', alt: 'Schweizerische Eidgenossenschaft Logo', altEn: 'Swiss Confederation logo' }],
    slug: 'schweizer-botschaft-moskau-2005',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com',
  },
  {
    id: 'continental-automotive-kaluga-2011',
    organisation: 'Continental Automotive Systems Rus',
    projektname: 'Continental Automotive Systems Rus, Kaluga',
    projektnameEn: 'Continental Automotive Systems Rus, Kaluga',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Kaluga',
    zeitraum: '2011',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'ausfuehrend',
    kategorie: 'elektro',
    metaZeile: 'Russland · Gebäudetechnik & Baumanagement',
    metaZeileEn: 'Russia · Building services & construction management',
    kurzText: 'Ausbau, Instandhaltung und Baumanagement der Fertigungsanlagen im laufenden Betrieb – alle Gewerke der Gebäudetechnik schlüsselfertig, einschließlich Reinstarbeitsplätzen.',
    kurzTextEn: 'Expansion, maintenance and construction management of the production facilities during ongoing operation — all building services trades on a turnkey basis, including cleanroom workstations.',
    darstellung: 'logo-gross',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'continental.png', alt: 'Continental Logo', altEn: 'Continental logo' }],
    slug: 'continental-automotive-kaluga-2011',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com',
  },
  {
    id: 'continental-reifenwerk-kaluga',
    organisation: 'Continental',
    projektname: 'Continental Reifenwerk, Kaluga',
    projektnameEn: 'Continental tyre plant, Kaluga',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Kaluga',
    zeitraum: '2004',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'unklar',
    kategorie: 'elektro',
    metaZeile: 'Russland · Elektrotechnik',
    metaZeileEn: 'Russia · Electrical engineering',
    kurzText: 'Elektrotechnische Ausrüstung für einen weiteren Continental-Standort in Kaluga.',
    kurzTextEn: 'Electrical equipment for a further Continental site in Kaluga.',
    darstellung: 'logo-gross',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'continental.png', alt: 'Continental Logo', altEn: 'Continental logo' }],
    slug: null,
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com (Kachel ohne Detailseite)',
  },
  {
    id: 'vw-werk-kaluga-2008',
    organisation: 'Volkswagen Russia',
    projektname: 'Volkswagenwerk, Kaluga',
    projektnameEn: 'Volkswagen plant, Kaluga',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Kaluga',
    zeitraum: '2008–2009',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'nachunternehmer',
    kategorie: 'netzwerk',
    metaZeile: 'Russland · Netzwerk- & Dateninstallation',
    metaZeileEn: 'Russia · Network & data installation',
    kurzText: 'Fernmelde- und Dateninstallation für das neu errichtete Volkswagenwerk in Kaluga – von der Planung bis zur Inbetriebnahme.',
    kurzTextEn: 'Telecommunications and data installations for the newly built Volkswagen plant in Kaluga — from design through to commissioning.',
    darstellung: 'logo-klein',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'volkswagen.png', alt: 'Volkswagen Logo', altEn: 'Volkswagen logo' }],
    slug: 'vw-werk-kaluga-2008',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com',
  },
  {
    id: 'benteler-kaluga-2011',
    organisation: 'Benteler Automobiltechnik',
    projektname: 'Benteler Automobiltechnik, Kaluga',
    projektnameEn: 'Benteler Automobiltechnik, Kaluga',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Kaluga',
    zeitraum: '2011',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'unklar',
    kategorie: 'elektro',
    metaZeile: 'Russland · Elektrotechnik',
    metaZeileEn: 'Russia · Electrical engineering',
    kurzText: 'Elektrotechnische Ausrüstung für die Betriebsstätte des Fahrwerkskomponenten-Herstellers Benteler in Kaluga.',
    kurzTextEn: 'Electrical equipment for the Kaluga production site of chassis component manufacturer Benteler.',
    darstellung: 'logo',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'benteler.png', alt: 'Benteler Logo', altEn: 'Benteler logo' }],
    slug: 'benteler-kaluga-2011',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com',
  },
  {
    id: 'ambassador-hotel-kaluga-2008',
    organisation: null,
    projektname: 'Ambassador Hotel & Boardinghouse, Kaluga',
    projektnameEn: 'Ambassador Hotel & Boarding House, Kaluga',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Kaluga',
    zeitraum: '2008',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'unklar',
    kategorie: 'hkls',
    metaZeile: 'Russland · Haustechnik & Elektrotechnik',
    metaZeileEn: 'Russia · Building services & electrical engineering',
    kurzText: 'Technische Gebäudeausrüstung für den 18.000 m² großen Hotel- und Boardinghouse-Komplex in Kaluga – inklusive Wellnessbereich.',
    kurzTextEn: 'Building services engineering for the 18,000 m² hotel and boarding house complex in Kaluga — including the wellness area.',
    darstellung: 'logo',
    textPlatte: null,
    textPlatteEn: null,
    /* Logo „Ambassador Hotel & Suites / Амбассадор Калуга“ vom Kunden geliefert. */
    logos: [{ datei: 'ambassador-kaluga.webp', alt: 'Ambassador Hotel & Suites Kaluga Logo', altEn: 'Ambassador Hotel & Suites Kaluga logo' }],
    slug: 'ambassador-hotel-kaluga-2008',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com',
  },
  {
    id: 'hilton-ararat-park-hyatt-hotel-moskau',
    organisation: null,
    projektname: 'Hilton / Ararat Park Hyatt Hotel, Moskau',
    projektnameEn: 'Hilton / Ararat Park Hyatt hotels, Moscow',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Moskau',
    zeitraum: null,
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'unklar',
    kategorie: 'hkls',
    metaZeile: 'Russland · Haustechnik & Elektrotechnik',
    metaZeileEn: 'Russia · Building services & electrical engineering',
    kurzText: 'Heizungs-, Klima- und Elektrotechnik für internationale Hotelstandorte in Moskau.',
    kurzTextEn: 'Heating, air conditioning and electrical systems for international hotel sites in Moscow.',
    darstellung: 'logo-doppelt',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'hilton.png', alt: 'Hilton Logo', altEn: 'Hilton logo' }, { datei: 'hyatt.png', alt: 'Hyatt Logo', altEn: 'Hyatt logo' }],
    slug: null,
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com (Kachel ohne Detailseite)',
  },
  {
    id: 'billa-einkaufsmaerkte-moskau',
    organisation: null,
    projektname: 'BILLA Einkaufsmärkte, Moskau',
    projektnameEn: 'BILLA supermarkets, Moscow',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Moskau',
    zeitraum: '2004–2005',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'unklar',
    kategorie: 'elektro',
    metaZeile: 'Russland · Gebäudetechnik · 21 Standorte',
    metaZeileEn: 'Russia · Building services · 21 sites',
    kurzText: 'Planung und Ausführung der gesamten Gebäudetechnik für 21 BILLA-Einkaufsmärkte im Großraum Moskau.',
    kurzTextEn: 'Design and delivery of all building services for 21 BILLA supermarkets in the greater Moscow area.',
    darstellung: 'logo',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'billa.png', alt: 'BILLA Logo', altEn: 'BILLA logo' }],
    slug: 'billa-einkaufsmaerkte-moskau',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com',
  },
  {
    id: 'mitsubishi-servicestation-moskau',
    organisation: 'Mitsubishi',
    projektname: 'Mitsubishi Servicestation, Moskau',
    projektnameEn: 'Mitsubishi service centre, Moscow',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Moskau',
    zeitraum: '2003',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'unklar',
    kategorie: 'elektro',
    metaZeile: 'Russland · Gebäudetechnik',
    metaZeileEn: 'Russia · Building services',
    kurzText: 'Komplette Gebäudetechnik für die Mitsubishi-Servicestation in Moskau – 12.300 m² auf zwei Ebenen.',
    kurzTextEn: 'Complete building services for the Mitsubishi service centre in Moscow — 12,300 m² on two levels.',
    darstellung: 'logo',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'mitsubishi.png', alt: 'Mitsubishi Logo', altEn: 'Mitsubishi logo' }],
    slug: null,
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com (Kachel ohne Detailseite)',
  },
  {
    id: 'botschaft-der-europaeischen-union-moskau',
    organisation: 'Botschaft der Europäischen Union',
    projektname: 'Botschaft der Europäischen Union, Moskau',
    projektnameEn: 'Delegation of the European Union, Moscow',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Moskau',
    zeitraum: '2001',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'unklar',
    kategorie: 'msr',
    metaZeile: 'Russland · Sicherheitstechnik',
    metaZeileEn: 'Russia · Security systems',
    kurzText: 'Komplette Sicherheitstechnik für die Botschaft der Europäischen Union in Moskau – realisiert im Winter unter knappem Zeitrahmen.',
    kurzTextEn: 'Complete security systems for the Delegation of the European Union in Moscow — delivered in winter to a tight schedule.',
    darstellung: 'logo',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'eu.png', alt: 'Botschaft der Europäischen Union Logo', altEn: 'European Union Delegation logo' }],
    slug: null,
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com (Kachel ohne Detailseite)',
  },
  {
    id: 'thyssenkrupp-schiffslackiererei-rijeka',
    organisation: 'ThyssenKrupp',
    projektname: 'thyssenkrupp Schiffslackiererei, Rijeka',
    projektnameEn: 'thyssenkrupp ship paint shop, Rijeka',
    land: 'Kroatien',
    landEn: 'Croatia',
    ort: 'Rijeka',
    zeitraum: '2001',
    referenzTyp: 'historisch',
    region: 'europa',
    rolle: 'unklar',
    kategorie: 'elektro',
    metaZeile: 'Kroatien · Elektrotechnik',
    metaZeileEn: 'Croatia · Electrical engineering',
    kurzText: 'Elektrotechnik für eine Schiffslackiererei in Rijeka – Industrieanlage für thyssenkrupp.',
    kurzTextEn: 'Electrical engineering for a ship paint shop in Rijeka — an industrial facility for thyssenkrupp.',
    darstellung: 'logo',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'thyssenkrupp.png', alt: 'thyssenkrupp Logo', altEn: 'thyssenkrupp logo' }],
    slug: null,
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com (Kachel ohne Detailseite)',
  },
  {
    id: 'osze-hauptquartier-pristina',
    organisation: 'OSZE',
    projektname: 'OSZE-Hauptquartier, Pristina',
    projektnameEn: 'OSCE headquarters, Pristina',
    land: 'Kosovo',
    landEn: 'Kosovo',
    ort: 'Pristina',
    zeitraum: '2000',
    referenzTyp: 'historisch',
    region: 'europa',
    rolle: 'unklar',
    kategorie: 'msr',
    metaZeile: 'Kosovo · Brandmeldetechnik',
    metaZeileEn: 'Kosovo · Fire detection systems',
    kurzText: 'Planung und Installation der Brandmeldeanlage für das OSZE-Hauptquartier in Pristina.',
    kurzTextEn: 'Design and installation of the fire alarm system for the OSCE headquarters in Pristina.',
    darstellung: 'logo',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'osce.png', alt: 'OSZE Logo', altEn: 'OSCE logo' }],
    slug: null,
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com (Kachel ohne Detailseite)',
  },
  {
    /* Zusammengeführt aus den früheren Kacheln „Bautech, Gewerbebau“ und
       „STREIF, Bauprojekt“ (Kundenkorrektur). */
    id: 'interorto-jerewan-1991',
    organisation: 'Fa. Bautech',
    projektname: 'Deutsches Prothesenzentrum „Interorto“, Jerewan',
    projektnameEn: 'German Prosthetics Centre “Interorto”, Yerevan',
    land: 'Armenien',
    landEn: 'Armenia',
    ort: 'Jerewan',
    zeitraum: '1991–1992',
    /* TODO(Kunde): Ausführung durch Elektro Deiters vor Gründung der ELCON GmbH bestätigen. */
    fussnote: {
      de: 'Ausgeführt vor der Gründung der ELCON GmbH (1993) durch Elektro Deiters.',
      en: 'Carried out by Elektro Deiters before ELCON GmbH was founded in 1993.',
    },
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'nachunternehmer',
    kategorie: 'elektro',
    metaZeile: 'Armenien · Elektrotechnik',
    metaZeileEn: 'Armenia · Electrical engineering',
    kurzText: 'Elektrotechnische Anlagen für das Deutsche Prothesenzentrum „Interorto“ in Jerewan – im Auftrag von Bautech; Generalunternehmer war die STREIF Zweckbau AG.',
    kurzTextEn: 'Electrical installations for the German Prosthetics Centre “Interorto” in Yerevan — commissioned by Bautech; the general contractor was STREIF Zweckbau AG.',
    darstellung: 'logo-doppelt',
    textPlatte: null,
    textPlatteEn: null,
    logos: [
      { datei: 'bautech.png', alt: 'Bautech Logo', altEn: 'Bautech logo' },
      { datei: 'streif.png', alt: 'STREIF Logo', altEn: 'STREIF logo' },
    ],
    slug: 'interorto-jerewan-1991',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com; Kundenkorrektur (Projektangaben)',
  },
  {
    id: 'europaeische-handelsbank-moskau',
    organisation: 'HOCHTIEF',
    projektname: 'Europäische Handelsbank, Bürogebäude, Moskau',
    projektnameEn: 'Europäische Handelsbank, office building, Moscow',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Moskau',
    // TODO(Kunde): Ausführungszeitraum nicht angegeben.
    zeitraum: null,
    referenzTyp: 'unbestimmt',
    region: 'gus',
    rolle: 'nachunternehmer',
    kategorie: 'elektro',
    metaZeile: 'Russland · Elektrotechnik',
    metaZeileEn: 'Russia · Electrical engineering',
    kurzText: 'Elektrotechnische Leistungen für das Bürogebäude der Europäischen Handelsbank in Moskau. Auftraggeber: HOCHTIEF.',
    kurzTextEn: 'Electrical works for the office building of Europäische Handelsbank in Moscow. Client: HOCHTIEF.',
    /* Auf Weisung des Auftraggebers (02.12.2026) wieder mit HOCHTIEF-Logo. */
    darstellung: 'logo',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'hochtief.png', alt: 'HOCHTIEF Logo', altEn: 'HOCHTIEF logo' }],
    slug: null,
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    /* Auf Weisung des Auftraggebers nicht mehr auf der Startseite. */
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com (Kachel ohne Detailseite)',
  },
  {
    id: 'hoffmann-la-roche-verwaltungsgebaeude-moskau',
    organisation: 'Hoffmann-La Roche',
    projektname: 'Hoffmann-La Roche Verwaltungsgebäude, Moskau',
    projektnameEn: 'Hoffmann-La Roche administration building, Moscow',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Moskau',
    zeitraum: '1999',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'unklar',
    kategorie: 'elektro',
    metaZeile: 'Russland · Elektrotechnik',
    metaZeileEn: 'Russia · Electrical engineering',
    kurzText: 'Renovierung des Verwaltungsgebäudes von Hoffmann-La Roche in Moskau.',
    kurzTextEn: 'Refurbishment of the Hoffmann-La Roche administration building in Moscow.',
    darstellung: 'logo',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'roche.png', alt: 'Hoffmann-La Roche Logo', altEn: 'Hoffmann-La Roche logo' }],
    slug: null,
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com (Kachel ohne Detailseite)',
  },
  {
    id: 'reha-zentrum-dedenevo-1993',
    organisation: 'CARE International',
    projektname: 'Reha-Zentrum für Kinder, Dedenewo (Region Moskau)',
    projektnameEn: 'Children’s rehabilitation centre, Dedenevo (Moscow Region)',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Dedenewo',
    zeitraum: '1993',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'unklar',
    kategorie: 'elektro',
    metaZeile: 'Russland · Elektro- & Kommunikationstechnik',
    metaZeileEn: 'Russia · Electrical & communications systems',
    kurzText: 'Elektrotechnische Anlagen und Kommunikationstechnik für ein Reha-Zentrum für Kinder in Dedenewo, Region Moskau – ein Projekt von CARE International.',
    kurzTextEn: 'Electrical installations and communications systems for a children’s rehabilitation centre in Dedenevo, Moscow Region — a CARE International project.',
    darstellung: 'logo',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'care.png', alt: 'CARE International Logo', altEn: 'CARE International logo' }],
    slug: 'reha-zentrum-dedenevo-1993',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com (Kachel ohne Detailseite)',
  },
  {
    id: 'deutsche-botschaft-riga',
    organisation: 'Auswärtiges Amt',
    projektname: 'Deutsche Botschaft, Riga',
    projektnameEn: 'German Embassy, Riga',
    land: 'Lettland',
    landEn: 'Latvia',
    ort: 'Riga',
    zeitraum: '1996',
    referenzTyp: 'historisch',
    region: 'europa',
    rolle: 'unklar',
    kategorie: 'elektro',
    metaZeile: 'Lettland · Elektrotechnik',
    metaZeileEn: 'Latvia · Electrical engineering',
    kurzText: 'Komplette Elektroinfrastruktur für die Deutsche Botschaft in Riga – Niederspannungsverteilung, Notstromversorgung, Brandmeldeanlagen und Blitzschutz, unter Erhalt der historischen Stuckdecken.',
    kurzTextEn: 'Complete electrical infrastructure for the German Embassy in Riga — low-voltage distribution, standby power supply, fire alarm systems and lightning protection, while preserving the historic stucco ceilings.',
    darstellung: 'logo',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'auswaertiges-amt.png', alt: 'Auswärtiges Amt Logo', altEn: 'German Federal Foreign Office logo' }],
    slug: null,
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com (Kachel ohne Detailseite)',
  },
  {
    id: 'deutsches-wohnviertel-moskau-1996',
    organisation: 'Auswärtiges Amt',
    projektname: 'Deutsches Wohnviertel, Moskau',
    projektnameEn: 'German residential quarter, Moscow',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Moskau',
    zeitraum: '1996–2001',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'unklar',
    kategorie: 'elektro',
    metaZeile: 'Russland · Elektrotechnik',
    metaZeileEn: 'Russia · Electrical engineering',
    kurzText: 'Vierjährige Modernisierung der elektrotechnischen Ausrüstung sowie Kommunikations-, Antennen- und Brandmeldeanlagen für das deutsche Wohnviertel in Moskau.',
    kurzTextEn: 'A four-year modernisation of the electrical equipment plus communication, antenna and fire alarm systems for the German residential quarter in Moscow.',
    darstellung: 'logo',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'auswaertiges-amt.png', alt: 'Auswärtiges Amt Logo', altEn: 'German Federal Foreign Office logo' }],
    slug: null,
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com (Kachel ohne Detailseite)',
  },
  {
    id: 'modernisierungsprojekt-moskau',
    organisation: 'AMR (Philipp Holzmann AG)',
    projektname: 'Modernisierungsprojekte, Moskau',
    projektnameEn: 'Modernisation projects, Moscow',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Moskau',
    zeitraum: '1994',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'nachunternehmer',
    kategorie: 'elektro',
    metaZeile: 'Russland · Elektro- & Kommunikationstechnik',
    metaZeileEn: 'Russia · Electrical & communications systems',
    kurzText: 'Planung und Ausführung von Elektro- und Kommunikationstechnik für neun Modernisierungsprojekte in Moskau – u.&nbsp;a. Hotel Baltschug Kempinski und mehrere Repräsentanzgebäude, im Auftrag der AMR (Philipp Holzmann AG).',
    kurzTextEn: 'Design and delivery of electrical and communications systems for nine modernisation projects in Moscow — among them the Hotel Baltschug Kempinski and several representative offices, commissioned by AMR (Philipp Holzmann AG).',
    darstellung: 'logo',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'philipp-holzmann.png', alt: 'Philipp Holzmann AG Logo', altEn: 'Philipp Holzmann AG logo' }],
    slug: null,
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com (Kachel ohne Detailseite)',
  },
  {
    id: 'nord-stream-wartung-seit-2012',
    organisation: 'Nord Stream AG',
    projektname: 'Nord Stream 1-Pipeline, Wartung & Instandhaltung',
    projektnameEn: 'Nord Stream 1 pipeline, servicing & maintenance',
    land: 'Ostsee',
    landEn: 'Baltic Sea',
    ort: null,
    zeitraum: '2012–2023',
    referenzTyp: 'historisch',
    region: 'ostsee',
    rolle: 'unklar',
    kategorie: 'planung',
    metaZeile: 'Ostsee · Planung & Betrieb',
    metaZeileEn: 'Baltic Sea · Design & operation',
    kurzText: 'Wartung und Instandhaltung der Nord Stream 1-Pipeline.',
    kurzTextEn: 'Servicing and maintenance of the Nord Stream 1 pipeline.',
    darstellung: 'logo-gross',
    textPlatte: null,
    textPlatteEn: null,
    logos: [{ datei: 'nordstream.png', alt: 'Nord Stream Logo', altEn: 'Nord Stream logo' }],
    slug: 'nord-stream-wartung-seit-2012',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com',
  },
  {
    id: 'schubbeize-lipetsk-2006',
    organisation: null,
    projektname: 'Schubbeize, Lipetsk',
    projektnameEn: 'Pickling line, Lipetsk',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Lipetsk',
    zeitraum: '2006',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'unklar',
    kategorie: 'elektro',
    metaZeile: 'Russland · Elektrotechnik',
    metaZeileEn: 'Russia · Electrical engineering',
    kurzText: 'Mittelspannungsanlagentechnik, Trafos und Schaltschränke für eine Beizanlage in Lipetsk.',
    kurzTextEn: 'Medium-voltage switchgear, transformers and control cabinets for a pickling plant in Lipetsk.',
    /* NLMK-Logo („НЛМК Липецк“) vom Kunden geliefert (SVG, als WebP eingebunden). */
    darstellung: 'logo',
    textPlatte: 'Schubbeize',
    textPlatteEn: 'Pickling line',
    logos: [{ datei: 'nlmk-lipetsk.webp', alt: 'NLMK Lipetsk Logo', altEn: 'NLMK Lipetsk logo' }],
    slug: 'schubbeize-lipetsk-2006',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com',
  },
  {
    id: 'ziegelwerk-kiprewo-2006',
    organisation: 'Fa. Wienerberger',
    projektname: 'Ziegelwerk, Kiprewo',
    projektnameEn: 'Brickworks, Kiprevo',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Kiprewo',
    zeitraum: '2006',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'unklar',
    kategorie: 'elektro',
    metaZeile: 'Russland · Elektrotechnik',
    metaZeileEn: 'Russia · Electrical engineering',
    kurzText: 'Elektroversorgung inklusive Trafostation und Beleuchtung für das neue Wienerberger-Ziegelwerk.',
    kurzTextEn: 'Power supply including transformer station and lighting for the new Wienerberger brickworks.',
    /* Porotherm-Logo vom Kunden geliefert (SVG, als WebP eingebunden). */
    darstellung: 'logo',
    textPlatte: 'Ziegelwerk',
    textPlatteEn: 'Brickworks',
    logos: [{ datei: 'porotherm.webp', alt: 'Porotherm Logo', altEn: 'Porotherm logo' }],
    slug: 'ziegelwerk-kiprewo-2006',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com',
  },
  {
    id: 'villa-benilux-2006',
    organisation: 'Elit-Stroj',
    projektname: 'Villa Benelux, Moskau',
    projektnameEn: 'Villa Benelux, Moscow',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Moskau',
    zeitraum: '2006',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'generalunternehmer',
    kategorie: 'hkls',
    metaZeile: 'Russland · Haustechnik & Planung',
    metaZeileEn: 'Russia · Building services & design',
    kurzText: 'Komplette Planung der Haustechnik inklusive Schwachstrom, Schwimmbadtechnik und Regenwasserentwässerung.',
    kurzTextEn: 'Complete design of the building services including extra-low-voltage systems, swimming pool technology and rainwater drainage.',
    /* Logo „Benelux Residences“ vom Kunden geliefert (als WebP eingebunden). */
    darstellung: 'logo-gross',
    textPlatte: 'Villa Benelux',
    textPlatteEn: 'Villa Benelux',
    logos: [{ datei: 'benelux-residences.webp', alt: 'Benelux Residences Logo', altEn: 'Benelux Residences logo' }],
    slug: 'villa-benilux-2006',
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'freigegeben',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com',
  },
  {
    id: 'villa-rubljowskoje-chaussee-moskau-2005',
    organisation: 'Elit-Stroj',
    projektname: 'Luxusvilla in Barwicha, Rublevo-Uspenskoje-Chaussee, Moskau',
    projektnameEn: 'Luxury villa in Barvikha, Rublyovo-Uspenskoye Shosse, Moscow',
    land: 'Russland',
    landEn: 'Russia',
    ort: 'Moskau',
    zeitraum: '2005',
    referenzTyp: 'historisch',
    region: 'gus',
    rolle: 'nachunternehmer',
    kategorie: 'planung',
    metaZeile: 'Russland · Planung & Betrieb',
    metaZeileEn: 'Russia · Design & operation',
    kurzText: 'Planung und Ausführung sämtlicher technischer Anlagen für den Neubau einer privaten Villa.',
    kurzTextEn: 'Design and delivery of all technical installations for a new private villa.',
    /* Fotos vom Kunden geliefert (tragen Wasserzeichen von Immobilienportalen;
       TODO(Kunde): Nutzungsrechte bestätigen bzw. Fotos ohne Wasserzeichen liefern). */
    darstellung: 'text',
    textPlatte: 'Villa Moskau',
    textPlatteEn: 'Villa Moscow',
    logos: [],
    kachelbild: { datei: 'villa-rubljowskoje-halle.jpg', alt: 'Halle der Villa an der Rubljowskoje Chaussee', altEn: 'Hall of the villa on Rublyovskoye Shosse' },
    slug: 'villa-rubljowskoje-chaussee-moskau-2005',
    /* Auf Weisung des Auftraggebers ganz ans Ende der Projektübersicht. */
    amEnde: true,
    status: 'verified',
    verifiziert: true,
    logoFreigabe: 'entfaellt',
    textFreigabe: 'freigegeben',
    hervorgehoben: false,
    quelle: 'Bestandswebsite www.elcon-led.com',
  },
];

/* ---------------------------------------------------------------------- *
 * Referenzschreiben
 * ---------------------------------------------------------------------- */

export interface Referenzschreiben {
  /** Dateiname in src/assets/testimonials. */
  datei: string;
  absender: string;
  absenderEn: string;
  datum: string;
  datumEn: string;
  alt: string;
  altEn: string;
  status: ReferenzStatus;
  /** Hat der Absender der Veröffentlichung des Schreibens zugestimmt? */
  schreibenFreigabe: Freigabe;
}

/**
 * Dankschreiben und Empfehlungen aus dem ELCON-Archiv.
 *
 * Die Schreiben sind echt und liegen als Scan vor. Ob der jeweilige Absender
 * der Veröffentlichung im Internet zugestimmt hat, ist damit aber nicht
 * gesagt — mehrere stammen von Behörden und Abgeordneten. Alle Einträge
 * stehen deshalb auf `offen`.
 */
export const REFERENZSCHREIBEN: Referenzschreiben[] = [
  {
    datei: 'expo2000-hannover-2000.jpg',
    absender: 'EXPO 2000 Hannover GmbH',
    absenderEn: 'EXPO 2000 Hannover GmbH',
    datum: '31. Oktober 2000',
    datumEn: '31 October 2000',
    alt: 'Dankschreiben EXPO 2000 Hannover GmbH für die Ticketvertriebs-Partnerschaft',
    altEn: 'Letter of thanks from EXPO 2000 Hannover GmbH for the ticket sales partnership',
    status: 'verified',
    schreibenFreigabe: 'freigegeben',
  },
  {
    datei: 'osze-kosovo-2001.jpg',
    absender: 'OSZE-Mission im Kosovo',
    absenderEn: 'OSCE Mission in Kosovo',
    datum: '8. Februar 2001',
    datumEn: '8 February 2001',
    alt: 'Dankschreiben der OSZE-Mission im Kosovo für die Elektroinstallationen',
    altEn: 'Letter of thanks from the OSCE Mission in Kosovo for the electrical installations',
    status: 'verified',
    schreibenFreigabe: 'freigegeben',
  },
  {
    datei: 'kaluga-brewing-company-2001.jpg',
    absender: 'The Kaluga Brewing Company',
    absenderEn: 'The Kaluga Brewing Company',
    datum: '13. März 2001',
    datumEn: '13 March 2001',
    alt: 'Empfehlungsschreiben The Kaluga Brewing Company',
    altEn: 'Letter of recommendation from The Kaluga Brewing Company',
    status: 'verified',
    schreibenFreigabe: 'freigegeben',
  },
  {
    datei: 'kbc-dankschreiben-2001.jpg',
    absender: 'Kaluga Brewing Company',
    absenderEn: 'Kaluga Brewing Company',
    datum: '15. Juni 2001',
    datumEn: '15 June 2001',
    alt: 'Dankschreiben Kaluga Brewing Company',
    altEn: 'Letter of thanks from Kaluga Brewing Company',
    status: 'verified',
    schreibenFreigabe: 'freigegeben',
  },
  {
    datei: 'niedersaechsischer-landtag-stolze-2001.jpg',
    absender: 'Niedersächsischer Landtag · M. Stolze MdL',
    absenderEn: 'Lower Saxony State Parliament · M. Stolze MdL',
    datum: '17. November 2001',
    datumEn: '17 November 2001',
    alt: 'Schreiben von Michael Stolze MdL, Niedersächsischer Landtag',
    altEn: 'Letter from Michael Stolze, member of the Lower Saxony state parliament',
    status: 'verified',
    schreibenFreigabe: 'freigegeben',
  },
  {
    datei: 'bundesamt-bauwesen-riga-2002.jpg',
    absender: 'Bundesamt für Bauwesen und Raumordnung',
    absenderEn: 'German Federal Office for Building and Regional Planning',
    datum: '3. Januar 2002',
    datumEn: '3 January 2002',
    alt: 'Bestätigung Bundesamt für Bauwesen und Raumordnung zur Sanierung der Deutschen Botschaft Riga',
    altEn: 'Confirmation from the German Federal Office for Building and Regional Planning regarding the refurbishment of the German Embassy in Riga',
    status: 'verified',
    schreibenFreigabe: 'freigegeben',
  },
  {
    datei: 'valentin-klein-rexel-2002-01.jpg',
    absender: 'Valentin Klein GmbH / Rexel',
    absenderEn: 'Valentin Klein GmbH / Rexel',
    datum: '9. Januar 2002',
    datumEn: '9 January 2002',
    alt: 'Dankschreiben Valentin Klein GmbH / Rexel Elektrotechnik',
    altEn: 'Letter of thanks from Valentin Klein GmbH / Rexel Elektrotechnik',
    status: 'verified',
    schreibenFreigabe: 'freigegeben',
  },
  {
    datei: 'imco-moldova-vereinbarung-2002.jpg',
    absender: 'IMCO Ltd, Chișinău',
    absenderEn: 'IMCO Ltd, Chișinău',
    datum: '11. Januar 2002',
    datumEn: '11 January 2002',
    alt: 'Kooperationsvereinbarung ELCON GmbH und IMCO Ltd, Chișinău',
    altEn: 'Cooperation agreement between ELCON GmbH and IMCO Ltd, Chișinău',
    status: 'verified',
    schreibenFreigabe: 'freigegeben',
  },
  {
    datei: 'ministerul-energeticii-moldova-2002-01.jpg',
    absender: 'Ministerul Energeticii al Republicii Moldova',
    absenderEn: 'Ministerul Energeticii al Republicii Moldova',
    datum: '22. Januar 2002',
    datumEn: '22 January 2002',
    alt: 'Schreiben des Energieministeriums der Republik Moldau',
    altEn: 'Letter from the Ministry of Energy of the Republic of Moldova',
    status: 'verified',
    schreibenFreigabe: 'freigegeben',
  },
  {
    datei: 'energiewerkstatt-2002.jpg',
    absender: 'energiewerkstatt GmbH',
    absenderEn: 'energiewerkstatt GmbH',
    datum: '23. Januar 2002',
    datumEn: '23 January 2002',
    alt: 'Dankschreiben energiewerkstatt Gesellschaft für rationelle Energieverwendung mbH',
    altEn: 'Letter of thanks from energiewerkstatt Gesellschaft für rationelle Energieverwendung mbH',
    status: 'verified',
    schreibenFreigabe: 'freigegeben',
  },
  {
    datei: 'beta-gmbh-2002.jpg',
    absender: 'beta GmbH',
    absenderEn: 'beta GmbH',
    datum: '24. Januar 2002',
    datumEn: '24 January 2002',
    alt: 'Dankschreiben beta GmbH Betrieb energietechnischer Anlagen',
    altEn: 'Letter of thanks from beta GmbH Betrieb energietechnischer Anlagen',
    status: 'verified',
    schreibenFreigabe: 'freigegeben',
  },
  {
    datei: 'bundestag-kansy-2002.jpg',
    absender: 'Deutscher Bundestag · Dr.-Ing. D. Kansy MdB',
    absenderEn: 'German Bundestag · Dr.-Ing. D. Kansy MdB',
    datum: '24. Januar 2002',
    datumEn: '24 January 2002',
    alt: 'Schreiben von Dr.-Ing. Dietmar Kansy MdB, Deutscher Bundestag',
    altEn: 'Letter from Dr.-Ing. Dietmar Kansy, member of the German Bundestag',
    status: 'verified',
    schreibenFreigabe: 'freigegeben',
  },
  {
    datei: 'niedersaechsischer-landtag-heide-2002.jpg',
    absender: 'Niedersächsischer Landtag · L. von der Heide MdL',
    absenderEn: 'Lower Saxony State Parliament · L. von der Heide MdL',
    datum: '4. Februar 2002',
    datumEn: '4 February 2002',
    alt: 'Schreiben von Lutz von der Heide MdL, Niedersächsischer Landtag',
    altEn: 'Letter from Lutz von der Heide, member of the Lower Saxony state parliament',
    status: 'verified',
    schreibenFreigabe: 'freigegeben',
  },
  {
    datei: 'bundeskanzleramt-2002.jpg',
    absender: 'Bundesrepublik Deutschland, Der Bundeskanzler',
    absenderEn: 'Federal Republic of Germany, The Federal Chancellor',
    datum: '5. Februar 2002',
    datumEn: '5 February 2002',
    alt: 'Schreiben aus dem Bundeskanzleramt im Auftrag von Bundeskanzler Schröder',
    altEn: 'Letter from the German Federal Chancellery on behalf of Chancellor Schröder',
    status: 'verified',
    schreibenFreigabe: 'freigegeben',
  },
  {
    datei: 'siemens-spls-2002.jpg',
    absender: 'Siemens SPLS · Jörg Mattern',
    absenderEn: 'Siemens SPLS · Jörg Mattern',
    datum: '28. Februar 2002',
    datumEn: '28 February 2002',
    alt: 'Dankschreiben Siemens Procurement and Logistics Services',
    altEn: 'Letter of thanks from Siemens Procurement and Logistics Services',
    status: 'verified',
    schreibenFreigabe: 'freigegeben',
  },
  {
    datei: 'abb-airport-technologies-2002.jpg',
    absender: 'ABB Airport Technologies GmbH',
    absenderEn: 'ABB Airport Technologies GmbH',
    datum: '18. März 2002',
    datumEn: '18 March 2002',
    alt: 'Bestätigung ABB Airport Technologies GmbH',
    altEn: 'Confirmation from ABB Airport Technologies GmbH',
    status: 'verified',
    schreibenFreigabe: 'freigegeben',
  },
  {
    datei: 'ministerul-energeticii-moldova-2002-02.jpg',
    absender: 'Ministerul Energeticii al Republicii Moldova',
    absenderEn: 'Ministerul Energeticii al Republicii Moldova',
    datum: '2002',
    datumEn: '2002',
    alt: 'Dankschreiben des Energieministeriums der Republik Moldau',
    altEn: 'Letter of thanks from the Ministry of Energy of the Republic of Moldova',
    status: 'verified',
    schreibenFreigabe: 'freigegeben',
  },
  {
    datei: 'louis-heuser-2002.jpg',
    absender: 'Louis Heuser GmbH & Co. KG',
    absenderEn: 'Louis Heuser GmbH & Co. KG',
    datum: '7. August 2002',
    datumEn: '7 August 2002',
    alt: 'Schreiben der Louis Heuser GmbH & Co. KG zur langjährigen Zusammenarbeit',
    altEn: 'Letter from Louis Heuser GmbH & Co. KG on the long-standing cooperation',
    status: 'verified',
    schreibenFreigabe: 'freigegeben',
  },
  {
    datei: 'rexel-valentin-klein-2002-08.jpg',
    absender: 'REXEL Deutschland / Valentin Klein',
    absenderEn: 'REXEL Deutschland / Valentin Klein',
    datum: '12. August 2002',
    datumEn: '12 August 2002',
    alt: 'Dankschreiben REXEL Deutschland Elektrofachgroßhandel',
    altEn: 'Letter of thanks from REXEL Deutschland electrical wholesalers',
    status: 'verified',
    schreibenFreigabe: 'freigegeben',
  },
  {
    datei: 'sonepar-2002.jpg',
    absender: 'Sonepar Deutschland, Region Nord-Ost',
    absenderEn: 'Sonepar Deutschland, Region Nord-Ost',
    datum: '14. August 2002',
    datumEn: '14 August 2002',
    alt: 'Dankschreiben Sonepar Deutschland/Region Nord-Ost GmbH',
    altEn: 'Letter of thanks from Sonepar Deutschland/Region Nord-Ost GmbH',
    status: 'verified',
    schreibenFreigabe: 'freigegeben',
  },
  {
    datei: 'assmann-beraten-planen-2003.jpg',
    absender: 'ASSMANN BERATEN + PLANEN GmbH',
    absenderEn: 'ASSMANN BERATEN + PLANEN GmbH',
    datum: '22. April 2003',
    datumEn: '22 April 2003',
    alt: 'Schreiben ASSMANN BERATEN + PLANEN GmbH',
    altEn: 'Letter from ASSMANN BERATEN + PLANEN GmbH',
    status: 'verified',
    schreibenFreigabe: 'freigegeben',
  },
  {
    datei: 'merten-2006.jpg',
    absender: 'Merten GmbH & Co. KG',
    absenderEn: 'Merten GmbH & Co. KG',
    datum: '15. Februar 2006',
    datumEn: '15 February 2006',
    alt: 'Persönliches Schreiben Merten GmbH & Co. KG',
    altEn: 'Personal letter from Merten GmbH & Co. KG',
    status: 'verified',
    schreibenFreigabe: 'freigegeben',
  },
];

/* ---------------------------------------------------------------------- *
 * Kundenlogos der Laufschrift
 * ---------------------------------------------------------------------- */

/** Branchengruppe — bestimmt die Reihenfolge in der Laufschrift. */
export type Logogruppe =
  | 'energie'
  | 'automobil'
  | 'hotellerie'
  | 'oeffentlich'
  | 'konsum'
  | 'industrie'
  | 'bau'
  | 'finanzen';

export interface Kundenlogo {
  name: string;
  /** Dateiname in src/assets/logos. */
  datei: string;
  gruppe: Logogruppe;
  /** Optisch größer setzen, weil die Marke sonst zu klein wirkt. */
  gross: boolean;
  /** Markenrechtliche Freigabe zur Verwendung auf dieser Website. */
  freigabe: Freigabe;
  status: ReferenzStatus;
}

/**
 * Logos für die Laufschrift auf der Startseite.
 *
 * Die Marken gehören den jeweiligen Rechteinhabern. Eine Freigabe zur
 * Verwendung auf dieser Website ist für keines der Logos belegt; alle stehen
 * deshalb auf `offen` und sind in LIVEGANG_CHECKLISTE.md aufgeführt.
 *
 * Nord Stream und Nord Stream 2 standen zwischenzeitlich nicht im Band; auf
 * ausdrückliche Weisung des Auftraggebers laufen sie wieder mit, und zwar an
 * erster Stelle.
 *
 * Die Reihenfolge folgt Branchen, nicht dem Zufall: Energie, Automobil, Hotellerie,
 * öffentliche Auftraggeber, Konsumgüter, Industrie, Bau, Finanzen. Innerhalb
 * einer Gruppe stehen die bekanntesten Marken vorn, damit das Band nicht mit
 * einem unbekannten Namen beginnt. Das Feld `gruppe` hält die Zuordnung fest;
 * wer ein Logo ergänzt, sieht daran, wo es hingehört.
 */
export const KUNDENLOGOS: Kundenlogo[] = [
  /* Energie und Infrastruktur — auf Weisung des Auftraggebers am Anfang */
  { name: 'Nord Stream', datei: 'nordstream.png', gross: false, gruppe: 'energie', freigabe: 'freigegeben', status: 'verified' },
  { name: 'Nord Stream 2', datei: 'nordstream2.png', gross: false, gruppe: 'energie', freigabe: 'freigegeben', status: 'verified' },

  /* Automobil und Zulieferer */
  { name: 'Volkswagen', datei: 'volkswagen.png', gross: true, gruppe: 'automobil', freigabe: 'freigegeben', status: 'verified' },
  { name: 'Audi', datei: 'audi.png', gross: false, gruppe: 'automobil', freigabe: 'freigegeben', status: 'verified' },
  { name: 'Porsche', datei: 'porsche.png', gross: true, gruppe: 'automobil', freigabe: 'freigegeben', status: 'verified' },
  { name: 'General Motors', datei: 'gm.png', gross: false, gruppe: 'automobil', freigabe: 'freigegeben', status: 'verified' },
  { name: 'Mitsubishi', datei: 'mitsubishi.png', gross: false, gruppe: 'automobil', freigabe: 'freigegeben', status: 'verified' },
  { name: 'Continental', datei: 'continental.png', gross: false, gruppe: 'automobil', freigabe: 'freigegeben', status: 'verified' },
  { name: 'Benteler', datei: 'benteler.png', gross: false, gruppe: 'automobil', freigabe: 'freigegeben', status: 'verified' },

  /* Hotellerie */
  { name: 'Hilton', datei: 'hilton.png', gross: false, gruppe: 'hotellerie', freigabe: 'freigegeben', status: 'verified' },
  { name: 'Hyatt', datei: 'hyatt.png', gross: false, gruppe: 'hotellerie', freigabe: 'freigegeben', status: 'verified' },
  { name: 'Ambassador Hotel', datei: 'ambassador-hotel.png', gross: false, gruppe: 'hotellerie', freigabe: 'freigegeben', status: 'verified' },

  /* Öffentliche Auftraggeber und Institutionen */
  { name: 'Auswärtiges Amt', datei: 'auswaertiges-amt.png', gross: false, gruppe: 'oeffentlich', freigabe: 'freigegeben', status: 'verified' },
  { name: 'Schweizerische Eidgenossenschaft', datei: 'schweiz-konsulat.png', gross: false, gruppe: 'oeffentlich', freigabe: 'freigegeben', status: 'verified' },
  { name: 'Botschaft der Europäischen Union', datei: 'eu.png', gross: false, gruppe: 'oeffentlich', freigabe: 'freigegeben', status: 'verified' },
  { name: 'OSZE', datei: 'osce.png', gross: false, gruppe: 'oeffentlich', freigabe: 'freigegeben', status: 'verified' },
  { name: 'SOS-Kinderdorf International', datei: 'sos-kinderdorf.png', gross: false, gruppe: 'oeffentlich', freigabe: 'freigegeben', status: 'verified' },
  { name: 'CARE International', datei: 'care.png', gross: false, gruppe: 'oeffentlich', freigabe: 'freigegeben', status: 'verified' },

  /* Konsumgüter und Handel */
  { name: 'Heineken', datei: 'heineken.png', gross: true, gruppe: 'konsum', freigabe: 'freigegeben', status: 'verified' },
  { name: 'AB InBev', datei: 'inbev.png', gross: false, gruppe: 'konsum', freigabe: 'freigegeben', status: 'verified' },
  { name: 'BILLA', datei: 'billa.png', gross: false, gruppe: 'konsum', freigabe: 'freigegeben', status: 'verified' },
  { name: 'Selgros', datei: 'selgros.png', gross: false, gruppe: 'konsum', freigabe: 'freigegeben', status: 'verified' },

  /* Industrie, Technik und Gesundheit */
  { name: 'Siemens', datei: 'siemens.png', gross: false, gruppe: 'industrie', freigabe: 'freigegeben', status: 'verified' },
  { name: 'thyssenkrupp', datei: 'thyssenkrupp.png', gross: false, gruppe: 'industrie', freigabe: 'freigegeben', status: 'verified' },
  { name: 'Johnson & Johnson', datei: 'johnson-johnson.png', gross: false, gruppe: 'industrie', freigabe: 'freigegeben', status: 'verified' },
  { name: 'Hoffmann-La Roche', datei: 'roche.png', gross: false, gruppe: 'industrie', freigabe: 'freigegeben', status: 'verified' },

  /* Bau und Immobilien */
  { name: 'HOCHTIEF', datei: 'hochtief.png', gross: false, gruppe: 'bau', freigabe: 'freigegeben', status: 'verified' },
  { name: 'Philipp Holzmann AG', datei: 'philipp-holzmann.png', gross: false, gruppe: 'bau', freigabe: 'freigegeben', status: 'verified' },
  { name: 'Bau Grund AG', datei: 'baugrund.png', gross: false, gruppe: 'bau', freigabe: 'freigegeben', status: 'verified' },
  { name: 'Bautech', datei: 'bautech.png', gross: false, gruppe: 'bau', freigabe: 'freigegeben', status: 'verified' },
  { name: 'STREIF', datei: 'streif.png', gross: false, gruppe: 'bau', freigabe: 'freigegeben', status: 'verified' },
  { name: 'СтройСервис', datei: 'stroyservis.png', gross: false, gruppe: 'bau', freigabe: 'freigegeben', status: 'verified' },

  /* Finanzen */
  { name: 'Aeroflot-Bank', datei: 'aeroflot-bank.png', gross: false, gruppe: 'finanzen', freigabe: 'freigegeben', status: 'verified' },
];

/* ---------------------------------------------------------------------- *
 * Hilfsfunktionen
 *
 * Alle Ausgaben laufen über diese Filter. Einträge mit 'do-not-publish'
 * erscheinen dadurch an keiner Stelle der Website, ohne dass jede Seite das
 * einzeln prüfen müsste.
 * ---------------------------------------------------------------------- */

/** Darf überhaupt ausgegeben werden? */
export const darfErscheinen = (e: { status: ReferenzStatus }) => e.status !== 'do-not-publish';

/**
 * Projektreferenzen für die Projektübersicht.
 *
 * Einträge mit `nurStartseite` fehlen hier bewusst: Sie erscheinen nur im
 * Startseitenabschnitt „Aktuelle Projekte“ (siehe `startseitenReferenzen`).
 */
export const sichtbareReferenzen = PROJEKTREFERENZEN.filter(
  (r) => darfErscheinen(r) && !r.nurStartseite,
);

/** Referenzschreiben, die auf der Website erscheinen dürfen. */
export const sichtbareSchreiben = REFERENZSCHREIBEN.filter(darfErscheinen);

/** Kundenlogos, die auf der Website erscheinen dürfen. */
export const sichtbareLogos = KUNDENLOGOS.filter(darfErscheinen);


/** Ist die Referenz ein abgeschlossenes Projekt der Unternehmenshistorie? */
export const istHistorisch = (r: Projektreferenz) => r.referenzTyp === 'historisch';

/**
 * Sortierung der Projektübersicht: erst die festgesetzten Referenzen, dann
 * die übrigen nicht-historischen, zuletzt die historischen. Innerhalb der
 * Gruppen bleibt die bisherige Reihenfolge erhalten.
 */
/* Festgesetzte Projekte stehen vorn, gleich welcher Einstufung — auf
   Weisung des Auftraggebers steht dort Nord Stream 2, obwohl historisch. Die
   übrigen behalten ihre Reihenfolge aus der Datei. */
const festgesetzt = sichtbareReferenzen
  .filter((r) => r.reihenfolge)
  .sort((a, b) => (a.reihenfolge as number) - (b.reihenfolge as number));
const frei = sichtbareReferenzen.filter((r) => !r.reihenfolge && !r.amEnde);
const amEnde = sichtbareReferenzen.filter((r) => !r.reihenfolge && r.amEnde);

/* Historische Projekte chronologisch, das jüngste zuerst (nach dem ersten
   Jahr des Zeitraums). Gleiche Jahre und Einträge ohne Jahr behalten ihre
   Reihenfolge aus der Datei; ohne Jahr stehen sie am Ende. */
const startjahr = (r: Projektreferenz) => Number(r.zeitraum?.match(/[0-9]{4}/)?.[0] ?? 0);
const historischNachJahr = (liste: Projektreferenz[]) =>
  liste.map((r, i) => ({ r, i }))
    .sort((a, b) => startjahr(b.r) - startjahr(a.r) || a.i - b.i)
    .map(({ r }) => r);

export const referenzenNachTyp = [
  ...festgesetzt,
  ...frei.filter((r) => !istHistorisch(r)),
  ...historischNachJahr(frei.filter(istHistorisch)),
  ...amEnde,
];

/** Beginnt hier die Gruppe der historischen Referenzen? Nach vorn gesetzte
    historische Projekte zählen nicht dazu. */
export const beginntHistorischeGruppe = (r: Projektreferenz) => istHistorisch(r) && !r.reihenfolge;

/**
 * Referenzen für den Startseitenabschnitt "Aktuelle Projekte".
 *
 * Verlangt: geprüft, textlich freigegeben und ausdrücklich für die Startseite
 * markiert. Die Markierung ist das letzte Kriterium mit Absicht — ohne sie
 * entscheidet die Reihenfolge in der Datei darüber, was an prominentester
 * Stelle steht.
 *
 * Die Einstufung als 'historisch' schließt eine Referenz hier nicht mehr aus:
 * Welche Projekte vorn stehen, entscheidet der Auftraggeber über
 * `hervorgehoben`. Die Einstufung bleibt davon unberührt und steuert
 * weiterhin die Gruppierung der Projektübersicht.
 *
 * Reihenfolge nach `startseitenPosition` (Einträge ohne Angabe hinten, in
 * Dateireihenfolge), höchstens drei Kacheln. Einträge mit `nurStartseite`
 * sind hier eingeschlossen. Als Kartentext gilt `startseitenText ?? kurzText`.
 */
export const startseitenReferenzen = PROJEKTREFERENZEN.filter(
  (r) =>
    r.hervorgehoben &&
    darfErscheinen(r) &&
    r.status === 'verified' &&
    r.textFreigabe === 'freigegeben',
)
  .map((r, i) => ({ r, i }))
  .sort(
    (a, b) =>
      (a.r.startseitenPosition ?? Infinity) - (b.r.startseitenPosition ?? Infinity) || a.i - b.i,
  )
  .map(({ r }) => r)
  .slice(0, 3);

