// Çok dilli sözlük — futbolla (soccer/football) en çok ilgilenen ülke/dil grupları.
// ABD/Kanada için "soccer" terminolojisi özellikle ayrı tutulur (en-us).

export const DILLER = [
  { kod: 'tr', bayrak: '🇹🇷', ad: 'Türkçe' },
  { kod: 'en-gb', bayrak: '🇬🇧', ad: 'English (Football)' },
  { kod: 'en-us', bayrak: '🇺🇸', ad: 'English (Soccer)' },
  { kod: 'es', bayrak: '🇪🇸', ad: 'Español' },
  { kod: 'pt', bayrak: '🇧🇷', ad: 'Português' },
  { kod: 'de', bayrak: '🇩🇪', ad: 'Deutsch' },
  { kod: 'fr', bayrak: '🇫🇷', ad: 'Français' },
  { kod: 'it', bayrak: '🇮🇹', ad: 'Italiano' },
  { kod: 'ar', bayrak: '🇸🇦', ad: 'العربية' },
];

export const CEVIRI = {
  'tr': {
    canli_skorlar: 'Canlı Skorlar', oyuncu_ara: 'Oyuncu ara', takim_ara: 'Takım ara',
    hedef_takim: 'HEDEF TAKIM', oyuncu_label: 'OYUNCU', analiz_et: '🚀 ANALİZ ET',
    gecmis: 'Geçmiş Futbolcular', temizle: 'temizle', henuz_analiz_yok: 'Henüz analiz yok.',
    canli_yok: 'Şu an canlı maç yok — günün fikstürü gösteriliyor.',
    yukleniyor: 'Yükleniyor...', sonuc_yok: 'Sonuç bulunamadı.',
    devre_arasi: 'Devre Arası', mac_bitti: 'Bitti', baslamadi: 'Başlamadı',
    spor_adi: 'Futbol', dil_sec: 'Dil',
  },
  'en-gb': {
    canli_skorlar: 'Live Scores', oyuncu_ara: 'Search player', takim_ara: 'Search team',
    hedef_takim: 'TARGET CLUB', oyuncu_label: 'PLAYER', analiz_et: '🚀 ANALYSE',
    gecmis: 'Recent Players', temizle: 'clear', henuz_analiz_yok: 'No analysis yet.',
    canli_yok: 'No live matches right now — showing today\u2019s fixtures.',
    yukleniyor: 'Loading...', sonuc_yok: 'No results found.',
    devre_arasi: 'Half-time', mac_bitti: 'Full-time', baslamadi: 'Not started',
    spor_adi: 'Football', dil_sec: 'Language',
  },
  'en-us': {
    canli_skorlar: 'Live Scores', oyuncu_ara: 'Search player', takim_ara: 'Search club',
    hedef_takim: 'TARGET CLUB', oyuncu_label: 'PLAYER', analiz_et: '🚀 ANALYZE',
    gecmis: 'Recent Players', temizle: 'clear', henuz_analiz_yok: 'No analysis yet.',
    canli_yok: 'No live soccer matches right now — showing today\u2019s schedule.',
    yukleniyor: 'Loading...', sonuc_yok: 'No results found.',
    devre_arasi: 'Halftime', mac_bitti: 'Final', baslamadi: 'Not started',
    spor_adi: 'Soccer', dil_sec: 'Language',
  },
  'es': {
    canli_skorlar: 'Resultados en Vivo', oyuncu_ara: 'Buscar jugador', takim_ara: 'Buscar equipo',
    hedef_takim: 'EQUIPO OBJETIVO', oyuncu_label: 'JUGADOR', analiz_et: '🚀 ANALIZAR',
    gecmis: 'Jugadores Recientes', temizle: 'limpiar', henuz_analiz_yok: 'Aún no hay análisis.',
    canli_yok: 'No hay partidos en vivo ahora — mostrando los partidos de hoy.',
    yukleniyor: 'Cargando...', sonuc_yok: 'No se encontraron resultados.',
    devre_arasi: 'Descanso', mac_bitti: 'Finalizado', baslamadi: 'No iniciado',
    spor_adi: 'Fútbol', dil_sec: 'Idioma',
  },
  'pt': {
    canli_skorlar: 'Resultados em Direto', oyuncu_ara: 'Buscar jogador', takim_ara: 'Buscar clube',
    hedef_takim: 'CLUBE ALVO', oyuncu_label: 'JOGADOR', analiz_et: '🚀 ANALISAR',
    gecmis: 'Jogadores Recentes', temizle: 'limpar', henuz_analiz_yok: 'Ainda sem análises.',
    canli_yok: 'Sem jogos em direto agora — mostrando os jogos de hoje.',
    yukleniyor: 'Carregando...', sonuc_yok: 'Nenhum resultado encontrado.',
    devre_arasi: 'Intervalo', mac_bitti: 'Encerrado', baslamadi: 'Não iniciado',
    spor_adi: 'Futebol', dil_sec: 'Idioma',
  },
  'de': {
    canli_skorlar: 'Live-Ergebnisse', oyuncu_ara: 'Spieler suchen', takim_ara: 'Verein suchen',
    hedef_takim: 'ZIELVEREIN', oyuncu_label: 'SPIELER', analiz_et: '🚀 ANALYSIEREN',
    gecmis: 'Letzte Spieler', temizle: 'leeren', henuz_analiz_yok: 'Noch keine Analyse.',
    canli_yok: 'Gerade keine Live-Spiele — heutige Spielpaarungen werden angezeigt.',
    yukleniyor: 'Lädt...', sonuc_yok: 'Keine Ergebnisse gefunden.',
    devre_arasi: 'Halbzeit', mac_bitti: 'Abpfiff', baslamadi: 'Noch nicht begonnen',
    spor_adi: 'Fußball', dil_sec: 'Sprache',
  },
  'fr': {
    canli_skorlar: 'Scores en Direct', oyuncu_ara: 'Rechercher un joueur', takim_ara: 'Rechercher un club',
    hedef_takim: 'CLUB CIBLE', oyuncu_label: 'JOUEUR', analiz_et: '🚀 ANALYSER',
    gecmis: 'Joueurs Récents', temizle: 'effacer', henuz_analiz_yok: 'Aucune analyse pour le moment.',
    canli_yok: 'Aucun match en direct pour le moment — affichage des matchs du jour.',
    yukleniyor: 'Chargement...', sonuc_yok: 'Aucun résultat trouvé.',
    devre_arasi: 'Mi-temps', mac_bitti: 'Terminé', baslamadi: 'Pas commencé',
    spor_adi: 'Football', dil_sec: 'Langue',
  },
  'it': {
    canli_skorlar: 'Risultati in Diretta', oyuncu_ara: 'Cerca giocatore', takim_ara: 'Cerca squadra',
    hedef_takim: 'SQUADRA OBIETTIVO', oyuncu_label: 'GIOCATORE', analiz_et: '🚀 ANALIZZA',
    gecmis: 'Giocatori Recenti', temizle: 'pulisci', henuz_analiz_yok: 'Nessuna analisi ancora.',
    canli_yok: 'Nessuna partita dal vivo al momento — partite di oggi.',
    yukleniyor: 'Caricamento...', sonuc_yok: 'Nessun risultato trovato.',
    devre_arasi: 'Intervallo', mac_bitti: 'Finale', baslamadi: 'Non iniziata',
    spor_adi: 'Calcio', dil_sec: 'Lingua',
  },
  'ar': {
    canli_skorlar: 'النتائج المباشرة', oyuncu_ara: 'بحث عن لاعب', takim_ara: 'بحث عن فريق',
    hedef_takim: 'النادي المستهدف', oyuncu_label: 'اللاعب', analiz_et: '🚀 تحليل',
    gecmis: 'اللاعبون الأخيرون', temizle: 'مسح', henuz_analiz_yok: 'لا يوجد تحليل بعد.',
    canli_yok: 'لا توجد مباريات مباشرة الآن — يتم عرض مباريات اليوم.',
    yukleniyor: 'جار التحميل...', sonuc_yok: 'لم يتم العثور على نتائج.',
    devre_arasi: 'الشوط الأول', mac_bitti: 'انتهت', baslamadi: 'لم تبدأ',
    spor_adi: 'كرة القدم', dil_sec: 'اللغة',
  },
};

export function t(dil, key) {
  return (CEVIRI[dil] && CEVIRI[dil][key]) || CEVIRI['tr'][key] || key;
}
