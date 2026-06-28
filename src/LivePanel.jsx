import { useState, useEffect, useRef } from 'react'
import { DILLER, t } from './i18n'

/* ---- Dil seçici (üstte, sidebar başlığında) ---- */
export function DilSecici({ dil, setDil }) {
  const [acik, setAcik] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const dis = e => { if (ref.current && !ref.current.contains(e.target)) setAcik(false) }
    document.addEventListener('mousedown', dis)
    return () => document.removeEventListener('mousedown', dis)
  }, [])
  const aktif = DILLER.find(d => d.kod === dil) || DILLER[0]
  return (
    <div className="dilsec" ref={ref}>
      <button className="dilsec-btn" onClick={() => setAcik(v => !v)}>
        <span className="dilsec-bayrak">{aktif.bayrak}</span>
        <span className="dilsec-ad">{aktif.ad}</span>
        <span className="dilsec-ok">▾</span>
      </button>
      {acik && (
        <div className="dilsec-menu">
          {DILLER.map(d => (
            <button key={d.kod} className={'dilsec-opt' + (d.kod === dil ? ' on' : '')}
              onClick={() => { setDil(d.kod); setAcik(false) }}>
              <span className="dilsec-bayrak">{d.bayrak}</span>{d.ad}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/* ---- Canlı skor sidebar ---- */
export function LivePanel({ dil }) {
  const [ligler, setLigler] = useState([])
  const [loading, setLoading] = useState(true)
  const [hata, setHata] = useState('')

  async function cek() {
    try {
      const r = await fetch('/api/live')
      const d = await r.json()
      if (d.ok) { setLigler(d.ligler || []); setHata('') }
      else setHata(d.error || '')
    } catch (e) { setHata(String(e)) }
    finally { setLoading(false) }
  }

  useEffect(() => {
    cek()
    const iv = setInterval(cek, 30000) // 30 sn'de bir otomatik güncelle
    return () => clearInterval(iv)
  }, [])

  const durumEtiket = s => {
    if (s === 'HT') return t(dil, 'devre_arasi')
    if (s === 'FT' || s === 'AET' || s === 'PEN') return t(dil, 'mac_bitti')
    if (s === 'NS') return t(dil, 'baslamadi')
    if (s === '1H' || s === '2H' || s === 'LIVE') return null // dakika gösterilecek
    return s
  }

  return (
    <aside className="live-panel">
      <div className="live-head">
        <span className="live-dot" />
        <span>{t(dil, 'canli_skorlar')}</span>
      </div>
      {loading ? (
        <div className="live-state">{t(dil, 'yukleniyor')}</div>
      ) : hata ? (
        <div className="live-state err">⚠️ {hata}</div>
      ) : ligler.length === 0 ? (
        <div className="live-state">{t(dil, 'sonuc_yok')}</div>
      ) : (
        <div className="live-list">
          {ligler.some(l => l.maclar.some(m => ['1H', '2H', 'HT', 'LIVE'].includes(m.durum))) ? null : (
            <div className="live-info">{t(dil, 'canli_yok')}</div>
          )}
          {ligler.map(lig => (
            <div className="live-lig" key={lig.lig_id}>
              <div className="live-lig-h">
                {lig.bayrak ? <img src={lig.bayrak} alt="" /> : <span className="live-lig-ph">🏆</span>}
                <span>{lig.lig}</span>
                <small>{lig.ulke}</small>
              </div>
              {lig.maclar.slice(0, 8).map(m => {
                const etiket = durumEtiket(m.durum)
                const canli = ['1H', '2H', 'LIVE'].includes(m.durum)
                return (
                  <div className="live-mac" key={m.id}>
                    <div className="live-takim">
                      {m.ev.logo && <img src={m.ev.logo} alt="" />}
                      <span className={m.ev.kazandi ? 'won' : ''}>{m.ev.isim}</span>
                    </div>
                    <div className="live-skor-box">
                      <span className="live-skor">{m.skor.ev ?? '-'} : {m.skor.misafir ?? '-'}</span>
                      {canli
                        ? <span className="live-dk">{m.dakika ? m.dakika + "'" : 'LIVE'}</span>
                        : <span className="live-etiket">{etiket}</span>}
                    </div>
                    <div className="live-takim">
                      {m.misafir.logo && <img src={m.misafir.logo} alt="" />}
                      <span className={m.misafir.kazandi ? 'won' : ''}>{m.misafir.isim}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      )}
    </aside>
  )
}

/* ---- Autocomplete input (oyuncu / takım) ---- */
export function SuggestInput({ value, onChange, onPickSuggestion, onEnter, type, placeholder, label }) {
  const [oneriler, setOneriler] = useState([])
  const [acik, setAcik] = useState(false)
  const [yukleniyor, setYukleniyor] = useState(false)
  const ref = useRef(null)
  const debRef = useRef(null)

  useEffect(() => {
    const dis = e => { if (ref.current && !ref.current.contains(e.target)) setAcik(false) }
    document.addEventListener('mousedown', dis)
    return () => document.removeEventListener('mousedown', dis)
  }, [])

  function handleChange(v) {
    onChange(v)
    if (debRef.current) clearTimeout(debRef.current)
    if (!v.trim()) { setOneriler([]); setAcik(false); return }
    debRef.current = setTimeout(async () => {
      setYukleniyor(true)
      try {
        const r = await fetch('/api/suggest?type=' + type + '&q=' + encodeURIComponent(v.trim()))
        const d = await r.json()
        setOneriler(d.ok ? (d.sonuclar || []) : [])
        setAcik(true)
      } catch (e) { setOneriler([]) }
      finally { setYukleniyor(false) }
    }, 220)
  }

  return (
    <div className="field sugg-wrap" ref={ref}>
      <label>{label}</label>
      <input
        value={value}
        onChange={e => handleChange(e.target.value)}
        onFocus={() => { if (oneriler.length) setAcik(true) }}
        onKeyDown={e => { if (e.key === 'Enter') { setAcik(false); onEnter && onEnter() } if (e.key === 'Escape') setAcik(false) }}
        placeholder={placeholder}
        autoComplete="off"
      />
      {acik && (oneriler.length > 0 || yukleniyor) && (
        <div className="sugg-menu">
          {yukleniyor ? (
            <div className="sugg-empty">…</div>
          ) : oneriler.length === 0 ? (
            <div className="sugg-empty">—</div>
          ) : oneriler.map((o, i) => (
            <button className="sugg-item" key={(o.id ?? o.isim) + i}
              onClick={() => { onChange(o.isim); onPickSuggestion && onPickSuggestion(o); setAcik(false) }}>
              {(o.foto || o.logo) ? <img src={o.foto || o.logo} alt="" /> : <span className="sugg-ph">⚽</span>}
              <span className="sugg-n">{o.isim}</span>
              {o.uyruk && <span className="sugg-m">{o.uyruk}</span>}
              {o.ulke && <span className="sugg-m">{o.ulke}</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
