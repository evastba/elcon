/**
 * Anfrageformular — gemeinsame Logik für alle Sprachfassungen.
 *
 * Versandweg mit `formsubmit` (derzeit alle Kontaktseiten):
 * Das Formular wird ganz normal an FormSubmit (formsubmit.co) abgeschickt,
 * mit Anhängen (zusammen höchstens 10 MB). FormSubmit stellt die Anfrage per
 * E-Mail an die angegebene Adresse zu und leitet den Besucher danach mit
 * ?gesendet=1 auf die Kontaktseite zurück; dort erscheint die Danke-Meldung.
 * Eine neue Empfangsadresse muss bei FormSubmit einmalig über den Link in
 * der ersten Mail bestätigt werden.
 *
 * Versandweg ohne `formsubmit` (Endpunkt, vorbereitet):
 * 1. Die Anfrage geht an den Endpunkt (Cloudflare Pages Function
 *    functions/api/anfrage.js), der sie per E-Mail an info@elcon-led.com
 *    schickt — mit oder ohne Anhänge. Die Adresse kommt aus
 *    PUBLIC_ANFRAGE_URL (z. B. https://elcon.pages.dev/api/anfrage, solange
 *    die Website selbst auf GitHub Pages liegt), sonst /api/anfrage.
 * 2. Ist der Endpunkt nicht eingerichtet oder nicht erreichbar (404, 405,
 *    alle 5xx, Netzwerkfehler), ist das kein Fehler des Besuchers: Dann öffnet sich
 *    sein E-Mail-Programm mit der vorbereiteten Anfrage, und er wird gebeten,
 *    ausgewählte Dateien dort anzuhängen.
 * 3. Eine Fehlermeldung erscheint nur bei einem Fehler, den der Besucher
 *    selbst beheben kann: ungültige Eingabe (400), zu große (413) oder nicht
 *    zugelassene (415) Dateien. Serverfehler (5xx, auch 502 „Versand
 *    abgelehnt“) führen wie 2. zum E-Mail-Programm.
 *
 * TODO(Kunde): Versand einrichten — Brevo-Konto und API-Schlüssel,
 * Absender bzw. Domain bei Brevo bestätigen, Variablen BREVO_API_KEY /
 * ANFRAGE_VON / ANFRAGE_AN(_MOSKAU) im Cloudflare-Projekt "elcon". Kontakt RU
 * ruft den Endpunkt direkt auf (Option `endpunkt`), Kontakt DE vorerst nicht.
 */
import { trackEvent } from './track';

export const MAX_GESAMT = 10 * 1024 * 1024; // 10 MB (Grenze von FormSubmit)

export interface FormularTexte {
  vorbelegung: { art: string; gewerke: string; phase: string };
  entfernen: (name: string) => string;
  zuGross: (groesse: string) => string;
  sendet: string;
  danke: string;
  /** Hinweis, wenn das E-Mail-Programm übernimmt. */
  mailProgramm: string;
  mailProgrammMitDateien: (namen: string) => string;
  fehlerEingabe: string;
  fehlerGroesse: string;
  fehlerTyp: string;
  fehlerVersand: string;
  felder: { name: string; firma: string; email: string; telefon: string; standort: string };
  betreff: string;
  anhangHinweis: (namen: string) => string;
  /** Empfänger, wenn das E-Mail-Programm übernimmt; Standard info@elcon-led.com.
   *  Muss zum Feld "ziel" des Formulars passen (siehe functions/api/anfrage.js). */
  empfaenger?: string;
  /** Adresse des Versand-Endpunkts für dieses Formular; Standard ist der
   *  gemeinsame Endpunkt (PUBLIC_ANFRAGE_URL bzw. /api/anfrage). */
  endpunkt?: string;
  /** Empfangsadresse bei FormSubmit. Ist sie gesetzt, wird das Formular
   *  direkt an FormSubmit abgeschickt (siehe oben). */
  formsubmit?: string;
}

const ENDPUNKT: string = import.meta.env.PUBLIC_ANFRAGE_URL || '/api/anfrage';

/** Antworten, bei denen der Versanddienst schlicht nicht bereitsteht. Dazu
 *  zählen alle Serverfehler (5xx, auch 502 „Versand abgelehnt“ und die
 *  Cloudflare-Fehlerseiten 520–530): Der Besucher kann daran nichts ändern,
 *  und über das E-Mail-Programm geht seine Anfrage nicht verloren. */
const nichtVerfuegbar = (status: number) => status === 404 || status === 405 || status >= 500;

export function anfrageformular(t: FormularTexte) {
  const form = document.getElementById('requestForm') as HTMLFormElement | null;
  if (!form) return;

  if (t.formsubmit) {
    form.action = 'https://formsubmit.co/' + t.formsubmit;
    form.method = 'post';
    form.enctype = 'multipart/form-data';
    const versteckt = (name: string, value: string) => {
      const i = document.createElement('input');
      i.type = name === '_honey' ? 'text' : 'hidden';
      i.name = name;
      i.value = value;
      if (name === '_honey') {
        i.tabIndex = -1;
        i.autocomplete = 'off';
        i.setAttribute('aria-hidden', 'true');
        i.style.display = 'none';
      }
      form.appendChild(i);
    };
    const zurueck = new URL(location.pathname, location.origin);
    zurueck.searchParams.set('gesendet', '1');
    versteckt('_subject', t.betreff);
    versteckt('_template', 'table');
    versteckt('_captcha', 'false');
    versteckt('_next', zurueck.href);
    versteckt('_url', location.origin + location.pathname);
    versteckt('_honey', '');
  }

  /* Kommt der Besucher aus dem Leistungsfinder, steht seine Auswahl in der
     Adresse und wird in die Projektbeschreibung übernommen. */
  {
    const p = new URLSearchParams(location.search);
    const art = p.get('art');
    const gewerke = p.get('gewerke');
    const phase = p.get('phase');
    if (art || gewerke || phase) {
      const zeilen = [
        art && `${t.vorbelegung.art}: ${art}`,
        gewerke && `${t.vorbelegung.gewerke}: ${gewerke}`,
        phase && `${t.vorbelegung.phase}: ${phase}`,
      ].filter(Boolean);
      const feld = document.getElementById('fmsg') as HTMLTextAreaElement;
      feld.value = zeilen.join('\n') + '\n\n';
      feld.focus();
      feld.setSelectionRange(feld.value.length, feld.value.length);
    }
  }

  const feld = document.getElementById('uploadFeld') as HTMLElement;
  const eingabe = document.getElementById('ffiles') as HTMLInputElement;
  const liste = document.getElementById('uploadListe') as HTMLUListElement;
  const status = document.getElementById('formStatus') as HTMLParagraphElement;

  /* Rückkehr von FormSubmit nach erfolgreichem Versand. */
  const gesendet = new URLSearchParams(location.search).get('gesendet') === '1';

  /* FileList lässt sich nicht bearbeiten; die Auswahl wird hier geführt und
     über DataTransfer ins Eingabefeld zurückgeschrieben. */
  let dateien: File[] = [];

  /* Größenangabe in der Schreibweise der Seite: „1,2 MB“ (de), „1.2 MB“ (en). */
  const sprache = document.documentElement.lang || 'de';
  const lesbar = (bytes: number) => {
    const mb = bytes >= 1024 * 1024;
    const wert = mb ? bytes / 1024 / 1024 : Math.max(1, Math.round(bytes / 1024));
    try {
      return new Intl.NumberFormat(sprache, {
        style: 'unit', unit: mb ? 'megabyte' : 'kilobyte', unitDisplay: 'short',
        minimumFractionDigits: mb ? 1 : 0, maximumFractionDigits: mb ? 1 : 0,
      }).format(wert);
    } catch {
      return (mb ? wert.toFixed(1) : String(wert)) + (mb ? ' MB' : ' kB');
    }
  };

  /* Die Statuszeile bleibt dauerhaft im Dokument (leer = unsichtbar per CSS).
     Ein Live-Bereich, der erst mit dem Text eingeblendet wird, wird von
     VoiceOver und TalkBack oft nicht vorgelesen. */
  status.hidden = false;
  function melde(text: string, art: 'fehler' | 'erfolg' | 'hinweis' | null) {
    status.className = 'form-status' + (art ? ' ' + (art === 'fehler' ? 'ist-fehler' : 'ist-erfolg') : '');
    status.textContent = art ? text : '';
  }
  if (gesendet) {
    melde(t.danke, 'erfolg');
    status.scrollIntoView({ block: 'center' });
    history.replaceState(null, '', location.pathname);
  }

  function uebernehmen() {
    try {
      const dt = new DataTransfer();
      dateien.forEach((f) => dt.items.add(f));
      eingabe.files = dt.files;
    } catch {
      /* Ältere mobile Browser kennen den DataTransfer-Konstruktor nicht. Die
         Liste unten bleibt maßgeblich; gesendet wird aus `dateien`. Das Feld
         wird geleert, damit dieselbe Datei nach dem Entfernen erneut gewählt
         werden kann (sonst feuert kein change-Ereignis). */
      try { eingabe.value = ''; } catch { /* nichts zu tun */ }
    }

    liste.innerHTML = '';
    liste.hidden = dateien.length === 0;
    feld.classList.toggle('is-bereit', dateien.length > 0);

    dateien.forEach((f, i) => {
      const li = document.createElement('li');
      const name = document.createElement('span');
      name.className = 'datei-name';
      name.textContent = f.name;
      const groesse = document.createElement('span');
      groesse.className = 'datei-groesse';
      groesse.textContent = lesbar(f.size);
      const weg = document.createElement('button');
      weg.type = 'button';
      weg.setAttribute('aria-label', t.entfernen(f.name));
      weg.textContent = '✕';
      weg.addEventListener('click', () => { dateien.splice(i, 1); uebernehmen(); });
      li.append(name, groesse, weg);
      liste.appendChild(li);
    });

    const gesamt = dateien.reduce((s, f) => s + f.size, 0);
    melde(gesamt > MAX_GESAMT ? t.zuGross(lesbar(gesamt)) : '', gesamt > MAX_GESAMT ? 'fehler' : null);
  }

  eingabe.addEventListener('change', () => {
    dateien = dateien.concat(Array.from(eingabe.files || []));
    uebernehmen();
  });

  ['dragenter', 'dragover'].forEach((e) =>
    feld.addEventListener(e, (ev) => { ev.preventDefault(); feld.classList.add('is-bereit'); }));
  ['dragleave', 'drop'].forEach((e) =>
    feld.addEventListener(e, (ev) => { ev.preventDefault(); if (e === 'dragleave') feld.classList.remove('is-bereit'); }));
  feld.addEventListener('drop', (ev: DragEvent) => {
    dateien = dateien.concat(Array.from(ev.dataTransfer?.files || []));
    uebernehmen();
  });

  const wert = (n: string) => ((form.elements.namedItem(n) as HTMLInputElement | null)?.value || '').trim();

  /** Weg über das E-Mail-Programm, wenn der Versanddienst nicht bereitsteht. */
  function perMailProgramm() {
    const zeilen = [
      [t.felder.name, wert('name')],
      [t.felder.firma, wert('company')],
      [t.felder.email, wert('email')],
      [t.felder.telefon, wert('phone')],
      [t.felder.standort, wert('location')],
    ].filter(([, w]) => w).map(([b, w]) => `${b}: ${w}`);
    const namen = dateien.map((d) => d.name).join(', ');
    const text = zeilen.join('\n') + '\n\n' + wert('message') + (namen ? '\n\n' + t.anhangHinweis(namen) : '');
    melde(namen ? t.mailProgrammMitDateien(namen) : t.mailProgramm, 'hinweis');
    window.location.href =
      'mailto:' + (t.empfaenger ?? 'info@elcon-led.com') + '?subject=' + encodeURIComponent(t.betreff) + '&body=' + encodeURIComponent(text);
  }

  form.addEventListener('submit', async (e) => {
    const gesamtVorab = dateien.reduce((s, d) => s + d.size, 0);
    if (t.formsubmit) {
      /* Normales Absenden an FormSubmit; nur bei zu großen Anhängen anhalten. */
      if (gesamtVorab > MAX_GESAMT) { e.preventDefault(); melde(t.zuGross(lesbar(gesamtVorab)), 'fehler'); return; }
      trackEvent('anfrage_abgesendet', { anhaenge: dateien.length, sprache: document.documentElement.lang });
      melde(t.sendet, 'erfolg');
      return;
    }
    e.preventDefault();
    const gesamt = dateien.reduce((s, d) => s + d.size, 0);
    if (gesamt > MAX_GESAMT) { melde(t.zuGross(lesbar(gesamt)), 'fehler'); return; }

    trackEvent('anfrage_abgesendet', { anhaenge: dateien.length, sprache: document.documentElement.lang });

    const knopf = form.querySelector('button[type="submit"]') as HTMLButtonElement;
    knopf.disabled = true;
    melde(t.sendet, 'erfolg');

    /* Die Dateien gezielt anhängen — auf manchen Mobilgeräten lässt sich das
       Eingabefeld nicht aus der geführten Liste befüllen. */
    const daten = new FormData(form);
    daten.delete('files');
    dateien.forEach((d) => daten.append('files', d, d.name));

    try {
      let antwort: Response;
      try {
        antwort = await fetch(t.endpunkt ?? ENDPUNKT, { method: 'POST', body: daten });
      } catch {
        perMailProgramm();
        return;
      }
      if (antwort.ok) {
        form.reset();
        dateien = [];
        uebernehmen();
        melde(t.danke, 'erfolg');
        return;
      }
      if (nichtVerfuegbar(antwort.status)) { perMailProgramm(); return; }
      melde(
        antwort.status === 400 ? t.fehlerEingabe
          : antwort.status === 413 ? t.fehlerGroesse
          : antwort.status === 415 ? t.fehlerTyp
          : t.fehlerVersand,
        'fehler',
      );
    } finally {
      knopf.disabled = false;
    }
  });
}
