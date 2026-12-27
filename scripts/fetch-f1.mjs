import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = resolve(__dirname, '../src/data/carreras/f1.json');

const season = process.env.F1_SEASON || String(new Date().getUTCFullYear());
const calendarUrl = `https://api.jolpi.ca/ergast/f1/${season}.json`;
const lastResultsUrl = `https://api.jolpi.ca/ergast/f1/${season}/last/results.json`;

async function fetchJson(url) {
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
  return res.json();
}

try {
  const [calData, resData] = await Promise.all([
    fetchJson(calendarUrl),
    fetchJson(lastResultsUrl).catch(() => null),
  ]);

  const races = (calData?.MRData?.RaceTable?.Races || []).map((r) => ({
    ronda: Number(r.round),
    nombre: r.raceName,
    circuito: r.Circuit?.circuitName || '',
    ciudad: r.Circuit?.Location?.locality || '',
    pais: r.Circuit?.Location?.country || '',
    fechaUtc: r.date && r.time ? `${r.date}T${r.time}` : r.date ? `${r.date}T12:00:00Z` : '',
  }));

  const lastRaceRaw = resData?.MRData?.RaceTable?.Races?.[0];
  const ultimoResultado = lastRaceRaw
    ? {
        ronda: Number(lastRaceRaw.round),
        nombre: lastRaceRaw.raceName,
        circuito: lastRaceRaw.Circuit?.circuitName || '',
        fechaUtc: lastRaceRaw.date ? `${lastRaceRaw.date}T12:00:00Z` : '',
        podio: (lastRaceRaw.Results || []).slice(0, 5).map((item) => ({
          posicion: Number(item.position),
          piloto: `${item.Driver?.givenName || ''} ${item.Driver?.familyName || ''}`.trim(),
          equipo: item.Constructor?.name || '',
          tiempo: item.Time?.time || item.status || '',
        })),
      }
    : null;

  const payload = {
    temporada: Number(season),
    actualizadoUtc: new Date().toISOString(),
    fuente: calendarUrl,
    carreras: races,
    ultimoResultado,
  };

  await mkdir(dirname(outPath), { recursive: true });
  await writeFile(outPath, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  console.log(`Updated F1 ${season}: ${races.length} races.`);
} catch (err) {
  console.warn(`Could not refresh F1 data (${err.message}). Keeping existing snapshot.`);
  try {
    await readFile(outPath, 'utf8');
  } catch {
    process.exit(1);
  }
}
