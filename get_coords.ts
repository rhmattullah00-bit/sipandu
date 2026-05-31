import fs from 'fs';
import https from 'https';

const places = [
  "RS Pupuk Kaltim, Sangatta",
  "Lumbu Hotel, Sangatta",
  "Simpang Pendidikan, Sangatta",
  "Eramart, Sangatta",
  "Jalan Yos Sudarso 1, Sangatta",
  "Jalan APT Pranoto, Sangatta",
  "Jalan Diponegoro, Sangatta"
];

async function geocode(q: string) {
  return new Promise((resolve) => {
    const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=json&limit=1`;
    https.get(url, { headers: { 'User-Agent': 'SangattaMap/1.0' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (parsed && parsed.length > 0) resolve({ q, lat: parsed[0].lat, lon: parsed[0].lon });
          else resolve({ q, lat: null, lon: null });
        } catch (e) { resolve({ q, lat: null, lon: null }); }
      });
    });
  });
}

async function run() {
  for (const p of places) {
    const res = await geocode(p);
    console.log(res);
  }
}
run();
