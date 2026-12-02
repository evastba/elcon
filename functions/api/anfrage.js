/**
 * Gegenstelle des Anfrageformulars — läuft als Cloudflare Pages Function.
 *
 * Ein mailto:-Link kann keine Dateien mitnehmen. Sobald einer Anfrage
 * Unterlagen beiliegen, sendet das Formular sie deshalb hierher; der Endpunkt
 * stellt daraus eine E-Mail mit Anhängen zusammen.
 *
 * Versanddienst ist Brevo (brevo.com, Paris). Eingerichtet wird er über
 * Umgebungsvariablen im Cloudflare-Dashboard (Pages-Projekt → Settings →
 * Variables and Secrets):
 *
 *   BREVO_API_KEY      Schlüssel von brevo.com (als Secret)
 *   ANFRAGE_VON        Absenderadresse, bei Brevo als Absender bestätigt
 *   ANFRAGE_AN         Empfang für Kontakt DE, z. B. info@elcon-led.com
 *   ANFRAGE_AN_MOSKAU  Empfang für Kontakt RU, ohne Angabe elconmos@gmail.com
 *
 * Fehlt der Schlüssel, antwortet der Endpunkt mit 503. Das Formular fängt das
 * ab und weist den Besucher auf den Weg per E-Mail hin — es entsteht also kein
 * stiller Datenverlust.
 */

const MAX_GESAMT = 15 * 1024 * 1024;

/* Geprüft wird die Dateiendung, nicht der MIME-Typ: Mobilgeräte und
   CAD-Programme melden für DWG, DXF, IFC oder HEIC sehr unterschiedliche
   oder gar keine Typen — eine Typliste hat zulässige Dateien abgewiesen. */
const ERLAUBTE_ENDUNGEN = [
  'pdf', 'doc', 'docx', 'xls', 'xlsx', 'jpg', 'jpeg', 'png', 'heic', 'heif', 'webp',
  'zip', 'dwg', 'dxf', 'ifc',
];

/* Seiten, die den Endpunkt aufrufen dürfen. Solange die Website auf GitHub
   Pages liegt und nur diese Funktion auf Cloudflare läuft, kommt die Anfrage
   von einer anderen Adresse — ohne diese Freigabe blockiert der Browser sie. */
const HERKUNFT = [
  'https://elcon-led.com',
  'https://www.elcon-led.com',
  'https://elcon.pages.dev',
];

function cors(request) {
  const herkunft = request.headers.get('Origin') || '';
  const erlaubt = HERKUNFT.includes(herkunft) || /^https:\/\/[a-z0-9-]+\.elcon\.pages\.dev$/.test(herkunft);
  return erlaubt
    ? { 'Access-Control-Allow-Origin': herkunft, 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', Vary: 'Origin' }
    : {};
}

export function onRequestOptions({ request }) {
  return new Response(null, { status: 204, headers: cors(request) });
}

/* Base64 in Abschnitten. String.fromCharCode(...bytes) über die ganze Datei
   sprengt ab etwa 100 kB den Aufrufstapel — eine 1,2-MB-PNG brach den
   Versand damit ab. */
function base64(puffer) {
  const bytes = new Uint8Array(puffer);
  let binaer = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binaer += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  }
  return btoa(binaer);
}

const text = (s) => String(s ?? '').trim();

function escapeHtml(s) {
  return text(s).replace(/[&<>"']/g, (z) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[z]);
}

export async function onRequestPost(kontext) {
  const antwort = await verarbeiten(kontext);
  const kopf = new Headers(antwort.headers);
  for (const [k, v] of Object.entries(cors(kontext.request))) kopf.set(k, v);
  return new Response(antwort.body, { status: antwort.status, headers: kopf });
}

async function verarbeiten({ request, env }) {
  if (!env.BREVO_API_KEY) {
    return Response.json(
      { fehler: 'Versanddienst nicht eingerichtet: BREVO_API_KEY fehlt.' },
      { status: 503 },
    );
  }

  let daten;
  try {
    daten = await request.formData();
  } catch {
    return Response.json({ fehler: 'Anfrage nicht lesbar.' }, { status: 400 });
  }

  const name = text(daten.get('name'));
  const email = text(daten.get('email'));
  const nachricht = text(daten.get('message'));

  if (!name || !email || !nachricht) {
    return Response.json({ fehler: 'Name, E-Mail und Projektbeschreibung sind erforderlich.' }, { status: 400 });
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return Response.json({ fehler: 'Die E-Mail-Adresse ist ungültig.' }, { status: 400 });
  }

  const dateien = daten.getAll('files').filter((f) => f && typeof f === 'object' && f.size > 0);
  const gesamt = dateien.reduce((s, f) => s + f.size, 0);
  if (gesamt > MAX_GESAMT) {
    return Response.json({ fehler: 'Die Anhänge überschreiten 15 MB.' }, { status: 413 });
  }
  if (dateien.some((f) => !ERLAUBTE_ENDUNGEN.includes((f.name.split('.').pop() || '').toLowerCase()))) {
    return Response.json({ fehler: 'Ein Dateityp ist nicht zugelassen.' }, { status: 415 });
  }

  /* Das Anfrageformular steht in drei Sprachen, die Nachricht landet aber in
     demselben Postfach. Das versteckte Feld "lang" hält fest, aus welcher
     Fassung die Anfrage kam, damit in der richtigen Sprache geantwortet wird. */
  const sprache = { en: 'Englisch', ru: 'Russisch' }[daten.get('lang')] || 'Deutsch';

  /* Anfragen von der Seite „Kontakt RU“ gehen an das Büro in Moskau. Das
     Formular nennt nur ein Kürzel, keine Adresse — sonst ließe sich der
     Endpunkt als Versandrelais für beliebige Empfänger missbrauchen. */
  const empfaenger = daten.get('ziel') === 'moskau'
    ? env.ANFRAGE_AN_MOSKAU || 'elconmos@gmail.com'
    : env.ANFRAGE_AN || 'info@elcon-led.com';

  const felder = [
    ['Name', name],
    ['Unternehmen', text(daten.get('company'))],
    ['E-Mail', email],
    ['Telefon', text(daten.get('phone'))],
    ['Standort', text(daten.get('location'))],
    ['Sprache der Anfrage', sprache],
  ].filter(([, wert]) => wert);

  const html =
    '<h2>Projektanfrage über die Website</h2><table cellpadding="6">' +
    felder.map(([b, w]) => `<tr><td><strong>${escapeHtml(b)}</strong></td><td>${escapeHtml(w)}</td></tr>`).join('') +
    '</table><h3>Projektbeschreibung</h3><p>' +
    escapeHtml(nachricht).replace(/\n/g, '<br>') +
    '</p>' +
    (dateien.length ? `<p><strong>${dateien.length} Anhang/Anhänge</strong></p>` : '');

  const anhaenge = await Promise.all(
    dateien.map(async (f) => ({
      name: f.name,
      content: base64(await f.arrayBuffer()),
    })),
  );

  /* Ein Netzwerkfehler zum Versanddienst darf nicht als unbehandelte
     Ausnahme enden: Cloudflare antwortete dann mit einer 500-Seite ohne
     CORS-Kopfzeilen. Fehler landen im Log der Function (Real-time Logs). */
  let antwort;
  try {
    antwort = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': env.BREVO_API_KEY,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        sender: { name: 'ELCON Website', email: env.ANFRAGE_VON || 'website@elcon-led.com' },
        to: [{ email: empfaenger }],
        replyTo: { email, name },
        subject: `Projektanfrage über die Website — ${name.replace(/[\r\n]+/g, ' ')}`,
        htmlContent: html,
        ...(anhaenge.length ? { attachment: anhaenge } : {}),
      }),
    });
  } catch (fehler) {
    console.error('Brevo nicht erreichbar:', fehler);
    return Response.json({ fehler: 'Der Versanddienst ist nicht erreichbar.' }, { status: 502 });
  }

  if (!antwort.ok) {
    console.error('Brevo lehnt ab:', antwort.status, await antwort.text().catch(() => ''));
    return Response.json({ fehler: 'Der Versanddienst hat die Nachricht abgelehnt.' }, { status: 502 });
  }

  return Response.json({ ok: true });
}
