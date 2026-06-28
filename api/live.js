// Vercel Serverless Function — Canlı skorlar (lige göre gruplu).
//   GET /api/live                → şu an canlı olan tüm maçlar, lige göre gruplu
//   GET /api/live?date=YYYY-MM-DD → o güne ait tüm maçlar (canlı yoksa günün fikstürü), lige göre gruplu
//
// API_KEY ortam değişkeninden okunur (mevcut analyze.js ile aynı anahtar / kota).

const API_KEY = process.env.API_KEY || "";
const BASE = "https://v3.football.api-sports.io";

async function apiGet(path, params) {
  const qs = new URLSearchParams(params).toString();
  try {
    const r = await fetch(`${BASE}/${path}?${qs}`, { headers: { "x-apisports-key": API_KEY } });
    if (!r.ok) return [];
    const j = await r.json();
    return j.response ?? [];
  } catch (e) { return []; }
}

// öncelikli gösterilecek büyük ligler (üstte çıksın) — id: API-Football lig id'leri
const ONCELIK = [2, 3, 39, 140, 135, 78, 61, 88, 94, 203, 1, 9, 4, 848];

function macKisa(f) {
  return {
    id: f.fixture.id,
    durum: f.fixture.status.short,       // 1H, 2H, HT, FT, NS, vb.
    dakika: f.fixture.status.elapsed,
    tarih: f.fixture.date,
    ev: { isim: f.teams.home.name, logo: f.teams.home.logo, kazandi: f.teams.home.winner },
    misafir: { isim: f.teams.away.name, logo: f.teams.away.logo, kazandi: f.teams.away.winner },
    skor: { ev: f.goals.home, misafir: f.goals.away },
  };
}

function ligeGoreGrupla(fixtures) {
  const havuz = {};
  for (const f of fixtures) {
    const l = f.league;
    const key = l.id;
    if (!havuz[key]) {
      havuz[key] = {
        lig_id: l.id, lig: l.name, ulke: l.country, logo: l.logo, bayrak: l.flag,
        sezon: l.season, maclar: [],
      };
    }
    havuz[key].maclar.push(macKisa(f));
  }
  const liste = Object.values(havuz);
  liste.sort((a, b) => {
    const ia = ONCELIK.indexOf(a.lig_id), ib = ONCELIK.indexOf(b.lig_id);
    if (ia !== -1 && ib !== -1) return ia - ib;
    if (ia !== -1) return -1;
    if (ib !== -1) return 1;
    return (a.ulke || "").localeCompare(b.ulke || "");
  });
  return liste;
}

export default async function handler(req, res) {
  const q = req.query || {};
  try {
    if (!API_KEY) throw new Error("Sunucuda API_KEY tanımlı değil.");

    let fixtures = [];
    if (q.date) {
      fixtures = await apiGet("fixtures", { date: q.date.toString().trim() });
    } else {
      fixtures = await apiGet("fixtures", { live: "all" });
      // şu an canlı maç yoksa, bugünün programını göster (kullanıcı boş ekran görmesin)
      if (!fixtures.length) {
        const bugun = new Date().toISOString().slice(0, 10);
        fixtures = await apiGet("fixtures", { date: bugun });
      }
    }

    const ligler = ligeGoreGrupla(fixtures);
    res.setHeader("Cache-Control", "s-maxage=15, stale-while-revalidate=30");
    return res.status(200).json({ ok: true, guncelleme: new Date().toISOString(), ligler });
  } catch (e) {
    return res.status(200).json({ ok: false, error: e.message, ligler: [] });
  }
}
