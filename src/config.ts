/**
 * Zentrale Stammdaten und Schalter der Website.
 *
 * Alles, was an mehreren Stellen erscheint — Anschrift, Rufnummern,
 * Registerangaben, Ansprechpartner —, steht hier und nur hier. Impressum,
 * Datenschutzerklärung, Kontaktbereich und Fußzeile lesen daraus; eine
 * Änderung muss deshalb nicht im Markup nachgezogen werden.
 *
 * Angaben, die noch nicht vorliegen, stehen bewusst auf `null` statt auf einem
 * erfundenen Platzhalter. Die betroffenen Abschnitte entfallen dann auf der
 * Website ersatzlos — ein sichtbarer Hinweis auf die Lücke wäre für Besucher
 * irritierend und gehört nicht auf eine veröffentlichte Seite. Was fehlt,
 * steht stattdessen in LIVEGANG_CHECKLISTE.md, und `npm run build` gibt es im
 * Protokoll aus.
 */

export const company = {
  /** Vollständige Firmierung inklusive Rechtsform. */
  name: 'ELCON LED GmbH',

  /* Ladungsfähige Anschrift. */
  street: 'Bauernstraße 34',
  zip: '31275',
  city: 'Lehrte',
  /** Ortsteil; erscheint zusammen mit dem Ort in einer Zeile. */
  district: 'Immensen',
  country: 'Deutschland',
  /** Landesname für die englische Fassung der Anschrift. */
  countryEn: 'Germany',

  phone: '+49 (0) 5175 - 77 16 116',
  phoneHref: '+4951757716116',
  fax: '+49 (0) 5175 - 92 00 14',
  email: 'info@elcon-led.com',
  /**
   * Rufnummer für WhatsApp, ohne Zeichen und führendes Plus.
   *
   * Das ist das Mobiltelefon der Projektassistenz, nicht die Zentrale: Über
   * einen Festnetzanschluss lässt sich WhatsApp nicht führen, der bisherige
   * Verweis wäre ins Leere gelaufen.
   */
  whatsapp: '4915222580164',
  /** Dieselbe Nummer in lesbarer Schreibweise. */
  whatsappLesbar: '+49 (0) 152 - 22 58 01 64',

  /* ------------------------------------------------------------------ *
   * Pflichtangaben nach § 5 DDG — noch nicht belegt.
   *
   * Diese Felder sind vor dem Livegang mit den echten Werten aus dem
   * Handelsregisterauszug zu füllen. Solange sie auf `null` stehen, gilt das
   * Impressum als unvollständig; der Build weist darauf hin.
   * ------------------------------------------------------------------ */

  /** Namen der vertretungsberechtigten Geschäftsführung. */
  managingDirectors: ['Klaus-Jürgen Deiters'] as string[] | null,
  /** Registergericht. */
  registerCourt: 'Amtsgericht Hildesheim' as string | null,
  /** Handelsregisternummer. */
  registerNumber: 'HRB 202878' as string | null,
  /**
   * Umsatzsteuer-Identifikationsnummer nach § 27a UStG, Format DE + neun
   * Ziffern.
   *
   * Bewusst leer: Das bisherige Impressum auf www.elcon-led.com führt unter
   * dieser Überschrift "15/7773289". Das ist dem Format nach keine
   * Umsatzsteuer-Identifikationsnummer, sondern eine Steuernummer — sie wird
   * dort also falsch bezeichnet. Eine Steuernummer ist keine Pflichtangabe
   * nach § 5 DDG und gehört nicht ungeprüft ins Impressum. Die echte
   * USt-IdNr. ist nachzutragen; siehe LIVEGANG_CHECKLISTE.md.
   */
  vatId: null as string | null,
  /**
   * Steuernummer.
   *
   * Keine Pflichtangabe nach § 5 DDG, auf Wunsch des Auftraggebers aber
   * aufgenommen — korrekt als Steuernummer bezeichnet und nicht, wie im
   * bisherigen Impressum, als Umsatzsteuer-Identifikationsnummer. Sie
   * ersetzt die USt-IdNr nicht; die bleibt nachzutragen.
   */
  taxNumber: '15/7773289' as string | null,
  /** Zuständige Kammer oder Aufsichtsbehörde, falls einschlägig. */
  chamber: null as string | null,
  /** Berufsrechtliche Bezeichnung und Staat der Verleihung, falls einschlägig. */
  professionalTitle: null as string | null,
  /** Inhaltlich Verantwortlicher, falls abweichend von der Geschäftsführung. */
  contentResponsible: null as string | null,
} as const;

/**
 * Büro in Moskau (Seite „Kontakt RU“: /kontakt-ru/ deutsch, /en/contact-ru/
 * englisch). Angaben vom Auftraggeber geliefert (02.12.2026).
 */
export const bueroMoskau = {
  name: 'OOO Elcon TECH',
  adresse: {
    de: ['Prospekt Wernadskogo 103', 'Whg. 1/85, Aufgang 4', '119526 Moskau', 'Russland'],
    en: ['Prospekt Vernadskogo 103', 'Apt. 1/85, Entrance 4', '119526 Moscow', 'Russia'],
  },
  telefon: '+7 499 739 96 63',
  telefonHref: '+74997399663',
  email: 'elconmos@gmail.com',
  personen: [
    {
      name: { de: 'Olga Tsyplenkova', en: 'Olga Tsyplenkova' },
      funktion: { de: 'Geschäftsführerin', en: 'Managing Director' },
      mobil: '+7 916 020 77 36',
      mobilHref: '+79160207736',
    },
    {
      name: { de: 'Hilmija Mecinovic', en: 'Hilmija Mecinovic' },
      funktion: { de: 'Projektmanager / Ingenieur', en: 'Project Manager / Engineer' },
      mobil: '+7 916 900 27 65',
      mobilHref: '+79169002765',
    },
  ],
} as const;

/**
 * Ort in einer Zeile, wie er auf der Website erscheint.
 *
 * Der Ortsteil stand bisher als eigene Zeile darueber; zusammengezogen
 * bleibt die Anschrift kuerzer, ohne eine Angabe zu verlieren. Die
 * strukturierten Daten fuehren Ort und Postleitzahl weiterhin getrennt.
 */
export const ortZeile = `${company.zip} ${company.city}/${company.district}`;

/** Pflichtangaben nach § 5 DDG, die noch fehlen — Schlüssel und Klartext. */
export const fehlendePflichtangaben: { feld: string; de: string; en: string }[] = [
  !company.managingDirectors && {
    feld: 'managingDirectors',
    de: 'Vertretungsberechtigte Geschäftsführung',
    en: 'Authorised managing director(s)',
  },
  !company.registerCourt && {
    feld: 'registerCourt',
    de: 'Registergericht',
    en: 'Register court',
  },
  !company.registerNumber && {
    feld: 'registerNumber',
    de: 'Handelsregisternummer',
    en: 'Commercial register number',
  },
  /* Nach § 5 Abs. 1 Nr. 6 DDG nur Pflicht, sofern das Unternehmen eine
     USt-IdNr besitzt. Sie ist hier noch nicht belegt; die hinterlegte
     Steuernummer tritt nicht an ihre Stelle. */
  !company.vatId && {
    feld: 'vatId',
    de: 'Umsatzsteuer-Identifikationsnummer (§ 27a UStG), sofern vorhanden',
    en: 'VAT identification number, if the company holds one',
  },
].filter(Boolean) as { feld: string; de: string; en: string }[];

/** Gilt das Impressum als vollständig? */
export const impressumVollstaendig = fehlendePflichtangaben.length === 0;

/**
 * Bezeichnung der Geschäftsführung, abhängig von der Anzahl.
 *
 * Im Deutschen unterscheidet sich die Einzahl von der Mehrzahl; im Englischen
 * ist "Managing Director" die übliche Entsprechung zum GmbH-Geschäftsführer.
 * Das Geschlecht der Personen ist nicht bekannt, deshalb steht in der
 * Einzahl die geschlechtsneutrale Form.
 */
export function geschaeftsfuehrungLabel(anzahl: number, lang: 'de' | 'en'): string {
  if (lang === 'en') return anzahl === 1 ? 'Managing Director' : 'Managing Directors';
  return anzahl === 1 ? 'Geschäftsführung' : 'Geschäftsführung';
}

/* ====================================================================== *
 * Unternehmenshistorie
 * ====================================================================== */

/** Eine Station auf dem Zeitstrahl der Unternehmensseite. */
export interface Meilenstein {
  /** Jahreszahl oder Zeitangabe, wie sie erscheinen soll. */
  jahr: string;
  titel: string;
  titelEn: string;
  text: string;
  textEn: string;
}

/**
 * Stationen der Unternehmensgeschichte.
 *
 * Übernommen aus der Firmenvorstellung des Auftraggebers, Folie 2, im
 * Wortlaut der Vorlage. Die Reihenfolge der Liste ist die Reihenfolge auf dem
 * Zeitstrahl; weitere Stationen sind hier zu ergänzen.
 */
export const historie: Meilenstein[] = [
  {
    jahr: '1953',
    titel: 'Handwerkliche Wurzeln',
    titelEn: 'Craft origins',
    text: 'Gründung von Elektro Deiters in Immensen.',
    textEn: 'Elektro Deiters is founded in Immensen.',
  },
  {
    jahr: '1993',
    titel: 'ELCON GmbH',
    titelEn: 'ELCON GmbH',
    text: 'Gründung für das Auslandsgeschäft.',
    textEn: 'Founded for the international business.',
  },
  {
    jahr: '2013',
    titel: 'ELCON LED GmbH',
    titelEn: 'ELCON LED GmbH',
    text: 'Übernahme des Geschäftsbereichs TGA.',
    textEn: 'Takeover of the building services division.',
  },
  {
    jahr: '2021',
    titel: 'Gründung Northtech GmbH',
    titelEn: 'Northtech GmbH founded',
    text: 'Planung, Ausführung und Betreuung von Technik für erneuerbare Energien.',
    textEn: 'Design, delivery and maintenance of technology for renewable energy.',
  },
];

/* ====================================================================== *
 * Ansprechpartner
 * ====================================================================== */

export interface Ansprechpartner {
  /** Interner Schlüssel, erscheint nicht auf der Website. */
  id: string;
  vorname: string;
  nachname: string;
  /** Funktionsbezeichnung, deutsch und englisch. */
  funktion: string;
  funktionEn: string;
  /** Verantwortungsbereich in Stichworten, deutsch und englisch. */
  bereich: string | null;
  bereichEn: string | null;
  /** Durchwahl in lesbarer Form; `telefonHref` ohne Zeichen für den Link. */
  telefon: string | null;
  telefonHref: string | null;
  email: string | null;
  /** Dateiname in src/assets/personen; ohne Foto wird eine Initialenfläche gezeigt. */
  foto: string | null;
  /** Gesprochene Sprachen, als ISO-Kürzel, z. B. ['de', 'en']. */
  sprachen: string[];
  /** Auf der Kontaktseite anzeigen. */
  aufKontaktseite: boolean;
  /** In der Fußzeile anzeigen. */
  imFooter: boolean;
  /** Leistungsbereiche, bei denen die Person genannt wird (IDs aus data/finder.ts). */
  leistungsbereiche: string[];
  /** Datensatz gepflegt und aktuell. */
  aktiv: boolean;
  /**
   * Die Person hat der Veröffentlichung ihrer Daten auf der Website
   * zugestimmt. Ohne diese Zustimmung wird der Datensatz nicht ausgegeben,
   * auch wenn er vollständig ist.
   */
  veroeffentlichungsfreigabe: boolean;
}

/**
 * Reale Ansprechpartner der ELCON LED GmbH.
 *
 * Gepflegt wird ausschließlich hier. Ein Eintrag erscheint nur, wenn `aktiv`
 * und `veroeffentlichungsfreigabe` beide auf `true` stehen — so lässt sich
 * eine Person vorübergehend ausblenden, ohne den Datensatz zu verlieren.
 *
 * Fehlt ein freigegebenes Foto, setzt die Komponente die Initialen. Ein
 * KI-erzeugtes Portrait wäre die Darstellung einer Person, die es nicht
 * gibt, und kommt deshalb nicht in Betracht.
 *
 * Gepflegt wird die Liste ausschließlich hier. Ein Eintrag erscheint erst,
 * wenn `aktiv` und `veroeffentlichungsfreigabe` beide auf `true` stehen.
 */
export const ansprechpartner: Ansprechpartner[] = [
  {
    id: 'deiters',
    vorname: 'Klaus-Jürgen',
    nachname: 'Deiters',
    funktion: 'Geschäftsführer',
    funktionEn: 'Managing Director',
    bereich: null,
    bereichEn: null,
    telefon: company.phone,
    telefonHref: company.phoneHref,
    email: null,
    /* Kein freigegebenes Foto vorhanden. Die Komponente setzt dann die
       Initialen; ein KI-erzeugtes Portrait kommt nicht in Frage. */
    foto: null,
    sprachen: [],
    aufKontaktseite: true,
    imFooter: false,
    leistungsbereiche: [],
    aktiv: true,
    veroeffentlichungsfreigabe: true,
  },
  {
    id: 'geisler',
    vorname: 'Lisa',
    nachname: 'Geisler',
    funktion: 'Projektassistenz',
    funktionEn: 'Project Assistant',
    bereich: null,
    bereichEn: null,
    /* Mobilnummer; über sie läuft auch der WhatsApp-Verweis der Website. */
    telefon: '+49 (0) 152 - 22 58 01 64',
    telefonHref: '+4915222580164',
    email: null,
    /* Kein freigegebenes Foto vorhanden; die Komponente setzt die Initialen. */
    foto: null,
    sprachen: [],
    aufKontaktseite: true,
    imFooter: false,
    leistungsbereiche: [],
    /* Auf Wunsch des Auftraggebers nicht mehr auf der Website; der
       Datensatz bleibt erhalten und lässt sich mit aktiv: true wieder
       einblenden. */
    aktiv: false,
    veroeffentlichungsfreigabe: true,
  },
  {
    id: 'altenburg',
    vorname: 'Bastian',
    nachname: 'Altenburg',
    funktion: 'Projektassistenz',
    funktionEn: 'Project Assistant',
    bereich: null,
    bereichEn: null,
    telefon: '+49 (0) 162 - 18 09 07 8',
    telefonHref: '+491621809078',
    email: null,
    /* Kein freigegebenes Foto vorhanden; die Komponente setzt die Initialen. */
    foto: null,
    sprachen: [],
    aufKontaktseite: true,
    imFooter: false,
    leistungsbereiche: [],
    /* Auf Wunsch des Auftraggebers nicht mehr auf der Website; der
       Datensatz bleibt erhalten und lässt sich mit aktiv: true wieder
       einblenden. */
    aktiv: false,
    veroeffentlichungsfreigabe: true,
  },
];

/** Ansprechpartner, die tatsächlich ausgegeben werden dürfen. */
export const sichtbareAnsprechpartner = ansprechpartner.filter(
  (p) => p.aktiv && p.veroeffentlichungsfreigabe,
);

/* ====================================================================== *
 * Reichweitenmessung
 * ====================================================================== */

/**
 * Google-Analytics-4-Property-ID.
 *
 * Leer lassen, solange keine echte ID vorliegt: Dann wird weder das
 * Analytics-Skript geladen noch der Cookie-Banner angezeigt, und die
 * Datenschutzerklärung beschreibt die Seite korrekt als trackingfrei.
 * Sobald hier eine echte ID (Format `G-XXXXXXXXXX`) eingetragen wird,
 * schalten sich Banner, Consent-Speicherung und Analytics automatisch zu.
 */
export const GA_MEASUREMENT_ID = '';

export const analyticsEnabled = GA_MEASUREMENT_ID.length > 0;

/**
 * Token für Cloudflare Web Analytics.
 *
 * Cloudflare misst cookielos: Es werden keine Informationen auf dem Endgerät
 * gespeichert oder ausgelesen, es entstehen keine Nutzungsprofile und kein
 * geräteübergreifendes Wiedererkennen. Eine Einwilligung nach § 25 Abs. 1 TDDDG
 * ist deshalb nicht erforderlich — dieser Dienst läuft ohne Cookie-Banner.
 *
 * Den Token findet man im Cloudflare-Dashboard unter Analytics & Logs → Web
 * Analytics → Manage site → JS snippet; es ist die Zeichenkette hinter "token".
 *
 * Achtung: Für Pages-Projekte lässt sich Web Analytics im Dashboard auch mit
 * einem Schalter aktivieren, wobei Cloudflare das Skript selbst einfügt. Beides
 * gleichzeitig führt zu doppelter Zählung — entweder der Schalter oder dieser
 * Token, nicht beides.
 */
export const CF_BEACON_TOKEN = '';

/**
 * Auf true setzen, wenn Web Analytics stattdessen im Cloudflare-Dashboard über
 * den Schalter des Pages-Projekts aktiviert wurde.
 *
 * In diesem Fall fügt Cloudflare das Messskript selbst ein, ohne dass hier ein
 * Token steht. Die Datenschutzerklärung würde die Seite dann fälschlich als
 * trackingfrei beschreiben — dieser Schalter verhindert genau das: Er schaltet
 * den Cloudflare-Abschnitt im Rechtstext frei, ohne ein zweites Messskript
 * einzubinden.
 */
export const CF_ANALYTICS_VIA_DASHBOARD = true;

/** Bindet diese Seite das Messskript selbst ein? Nur dann, wenn ein Token
 *  hinterlegt ist — bei der Dashboard-Variante fügt Cloudflare es selbst ein. */
export const cloudflareBeaconInline = CF_BEACON_TOKEN.length > 0;

/** Läuft Cloudflare Web Analytics überhaupt — gleich auf welchem Weg?
 *  Steuert die Darstellung in der Datenschutzerklärung. */
export const cloudflareAnalyticsEnabled =
  cloudflareBeaconInline || CF_ANALYTICS_VIA_DASHBOARD;

/** Läuft überhaupt irgendeine Form der Reichweitenmessung? */
export const anyAnalyticsEnabled = analyticsEnabled || cloudflareAnalyticsEnabled;

/* ====================================================================== *
 * Anfrageformular
 * ====================================================================== */

/**
 * Grenzwerte des Anfrageformulars.
 *
 * Sie stehen hier, weil Formular und Endpunkt dieselben Werte brauchen: Das
 * Formular meldet die Überschreitung sofort, der Endpunkt weist sie noch
 * einmal ab. Eine Prüfung allein im Browser wäre wirkungslos, da sich der
 * Endpunkt auch direkt ansprechen lässt.
 */
export const formular = {
  /** Gesamtgröße aller Anhänge zusammen. */
  maxAnhangGesamt: 15 * 1024 * 1024,
  /** Größe einer einzelnen Datei. */
  maxAnhangEinzeln: 10 * 1024 * 1024,
  maxDateien: 10,
  maxLaengeName: 120,
  maxLaengeUnternehmen: 160,
  maxLaengeEmail: 254,
  maxLaengeTelefon: 40,
  maxLaengeOrt: 160,
  maxLaengeNachricht: 8000,
  /** Zulässige Dateiendungen, kleingeschrieben und mit Punkt. */
  erlaubteEndungen: [
    '.pdf', '.doc', '.docx', '.xls', '.xlsx',
    '.jpg', '.jpeg', '.png', '.zip', '.dwg', '.dxf', '.ifc',
  ],
} as const;

/** Datum der letzten inhaltlichen Änderung der Rechtstexte. */
export const legalLastUpdated = '20. September 2026';

/** Dasselbe Datum für die englische Fassung der Rechtstexte. */
export const legalLastUpdatedEn = '20 September 2026';

