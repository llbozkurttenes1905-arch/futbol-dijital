// Vercel Serverless Function — Autocomplete (oyuncu / takım), harfle başlayan arama.
//   GET /api/suggest?type=player&q=a   → "a" ile başlayan/içeren oyuncular
//   GET /api/suggest?type=team&q=a     → "a" ile başlayan/içeren takımlar
//
// API-Football'ın "players/profiles" araması gerçek dünyada ~3+ karakter altında
// güvenilir sonuç vermiyor; bu yüzden 1-2 harfli aramalarda geniş, sık karşılaşılan
// bir ön-liste (seed) üzerinden harf eşlemesi yapılır; 3+ harfte doğrudan API'ye gidilir.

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

function sade(t) {
  return (t || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
}

// geniş, tanınmış oyuncu seed listesi — 1-2 harfli aramalarda "X ile başlayanlar" hissi vermek için.
// API-Football id'leri bilinmediğinde isim üzerinden ikinci bir arama yapılır (cache'lenebilir).
const SEED_OYUNCU = [
  "Lionel Messi", "Cristiano Ronaldo", "Kylian Mbappe", "Erling Haaland", "Vinicius Junior",
  "Jude Bellingham", "Kevin De Bruyne", "Mohamed Salah", "Harry Kane", "Robert Lewandowski",
  "Neymar", "Luka Modric", "Toni Kroos", "Virgil van Dijk", "Bukayo Saka",
  "Phil Foden", "Rodri", "Jamal Musiala", "Pedri", "Gavi",
  "Lautaro Martinez", "Victor Osimhen", "Rafael Leao", "Federico Valverde", "Antoine Griezmann",
  "Marcus Rashford", "Bruno Fernandes", "Casemiro", "Declan Rice", "Martin Odegaard",
  "Alphonso Davies", "Achraf Hakimi", "Joao Felix", "Joshua Kimmich", "Ilkay Gundogan",
  "Sadio Mane", "Riyad Mahrez", "Son Heung-min", "Darwin Nunez", "Cody Gakpo",
  "Khvicha Kvaratskhelia", "Florian Wirtz", "Jonathan David", "Ademola Lookman", "Arda Guler",
  "Hakan Calhanoglu", "Kerem Akturkoglu", "Barış Alper Yılmaz", "Cengiz Under", "Irfan Can Kahveci",
  "Andre Onana", "Alisson Becker", "Thibaut Courtois", "Ederson", "Jan Oblak",
  "Manuel Neuer", "Marc-Andre ter Stegen", "Gianluigi Donnarumma", "David Alaba", "Sergio Ramos",
  "Ruben Dias", "William Saliba", "Eder Militao", "Kim Min-jae", "Josko Gvardiol",
  "Aurelien Tchouameni", "Frenkie de Jong", "Bernardo Silva", "Christian Pulisic", "Weston McKennie",
  "Endrick", "Gabriel Martinelli", "Bukayo Saka", "Leroy Sane", "Serge Gnabry",
  "Paulo Dybala", "Lorenzo Insigne", "Nicolo Barella", "Federico Chiesa", "Domenico Berardi",
  "Karim Benzema", "Zinedine Yazici", "Ousmane Dembele", "Marco Verratti", "Ngolo Kante",
  "Sergio Aguero", "Edinson Cavani", "Luis Suarez", "Angel Di Maria", "Paulo Gazzaniga",
];
const SEED_TAKIM = [
  "Arsenal", "Aston Villa", "Atletico Madrid", "Atalanta", "Ajax",
  "Barcelona", "Bayern Munich", "Bayer Leverkusen", "Benfica", "Borussia Dortmund",
  "Chelsea", "Celtic",
  "Everton",
  "Fenerbahce", "Feyenoord", "Fiorentina", "Flamengo",
  "Galatasaray", "Girona",
  "Inter Milan", "Inter Miami",
  "Juventus",
  "Lazio", "Leeds United", "Leicester City", "Liverpool", "Lyon",
  "Manchester City", "Manchester United", "Marseille", "Milan", "Monaco",
  "Napoli", "Newcastle United",
  "Porto", "PSG", "PSV",
  "Real Madrid", "Real Sociedad", "River Plate", "Roma",
  "Sevilla", "Sporting CP",
  "Tottenham", "Trabzonspor",
  "Villarreal",
  "West Ham",
  "Beşiktaş", "Başakşehir",
];

function harfFiltre(liste, q) {
  const sq = sade(q).toLowerCase();
  return liste.filter(isim => {
    const sIsim = sade(isim).toLowerCase();
    return sIsim.split(/\s+/).some(parca => parca.startsWith(sq)) || sIsim.startsWith(sq);
  });
}

export default async function handler(req, res) {
  const q = req.query || {};
  try {
    if (!API_KEY) throw new Error("Sunucuda API_KEY tanımlı değil.");
    const tip = (q.type || "player").toString();
    const term = (q.q || "").toString().trim();
    if (term.length < 1) return res.status(200).json({ ok: true, sonuclar: [] });

    if (tip === "team") {
      if (term.length >= 3) {
        const tt = await apiGet("teams", { search: term });
        const sonuclar = tt.slice(0, 10).map(t => ({
          id: t.team.id, isim: t.team.name, logo: t.team.logo, ulke: t.team.country,
        }));
        return res.status(200).json({ ok: true, sonuclar });
      }
      // 1-2 harf: seed listesinden harf eşleşmesi göster (hafif, hızlı)
      const adaylar = harfFiltre(SEED_TAKIM, term).slice(0, 10);
      const sonuclar = adaylar.map(isim => ({ id: null, isim, logo: null, ulke: null }));
      return res.status(200).json({ ok: true, sonuclar });
    }

    // tip === player
    if (term.length >= 3) {
      const pp = await apiGet("players/profiles", { search: term });
      const sonuclar = pp.slice(0, 10).map(p => ({
        id: p.player.id, isim: p.player.name, foto: p.player.photo, uyruk: p.player.nationality,
      }));
      return res.status(200).json({ ok: true, sonuclar });
    }
    // 1-2 harf: seed listesinden harf eşleşmesi göster
    const adaylar = harfFiltre(SEED_OYUNCU, term).slice(0, 10);
    const sonuclar = adaylar.map(isim => ({ id: null, isim, foto: null, uyruk: null }));
    return res.status(200).json({ ok: true, sonuclar });
  } catch (e) {
    return res.status(200).json({ ok: false, error: e.message, sonuclar: [] });
  }
}
