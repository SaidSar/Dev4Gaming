// Sección de la temporada en la Landing: cuenta regresiva + 4 dinámicas.
// Solo promete lo que la plataforma ya hace (betas gratis, reseñas, bugs,
// publicar versiones); no hay premios ni descuentos que el sitio no gestione.
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import SeasonCountdown from './SeasonCountdown'
import { trackEvent } from '../utils/track'
import '../styles/seasonal.css'

const PROMOS = [
  {
    id: 'maraton',
    tag: 'Jugadores',
    title: 'Maratón de betas',
    text: 'Vacaciones = tiempo para jugar. Todas las demos del catálogo son gratis y sin tarjeta.',
    cta: 'Ver catálogo',
    to: '/games',
  },
  {
    id: 'reto-12',
    tag: 'Reto 13–24 dic',
    title: '12 días, 12 reseñas',
    text: 'Una reseña o un bug al día hasta Nochebuena. Tu feedback llega directo a los parches de enero.',
    cta: 'Empezar el reto',
    to: '/games',
  },
  {
    id: 'devs-reyes',
    tag: 'Desarrolladores',
    title: 'Lanza tu beta antes de Reyes',
    text: 'Publica una versión antes del 6 de enero y llega a jugadores con tiempo libre para probarla.',
    cta: 'Publicar mi juego',
    to: '/desarrolladores',
  },
]

function SeasonalPromos({ season }) {
  const [shareStatus, setShareStatus] = useState('')
  const sectionRef = useRef(null)

  // Entrada escalonada de las tarjetas al aparecer en pantalla
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible')
      return
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.add('is-visible')
        io.disconnect()
      }
    }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [season])

  if (!season) return null

  function track(cta) {
    trackEvent('season_cta_click', { season: season.campaign, cta, placement: 'season_section' })
  }

  async function handleShare() {
    const url = `${window.location.origin}/?utm_source=referral&utm_medium=share&utm_campaign=${season.campaign}`
    const data = {
      title: 'Dev4Gaming',
      text: 'Esta Navidad regálale a alguien una beta indie: juega gratis y opina antes del lanzamiento.',
      url,
    }
    track('compartir')
    try {
      if (navigator.share) {
        await navigator.share(data)
        trackEvent('share', { method: 'web_share', content_type: 'season', item_id: season.campaign })
        setShareStatus('¡Gracias por compartir!')
      } else {
        await navigator.clipboard.writeText(url)
        trackEvent('share', { method: 'clipboard', content_type: 'season', item_id: season.campaign })
        setShareStatus('Enlace copiado. Pégalo en tu chat favorito.')
      }
    } catch (err) {
      // AbortError = el usuario cerró el diálogo de compartir: no es error
      if (err?.name !== 'AbortError') setShareStatus('No se pudo compartir. Copia la dirección del navegador.')
    }
  }

  return (
    <section ref={sectionRef} className="season-promos" aria-labelledby="season-promos-title">
      <div className="container">
        <header className="season-promos__header">
          <span className="season-promos__eyebrow">{season.name} · 1 dic – 6 ene</span>
          <h2 id="season-promos-title" className="season-promos__title">
            Esta Navidad, <span className="season-promos__accent">regala feedback</span>
          </h2>
          <p className="season-promos__lead">
            Los indies cierran el año puliendo sus betas. Juega, reseña y reporta bugs:
            el mejor regalo para un desarrollador es saber qué arreglar.
          </p>
          <SeasonCountdown season={season} />
        </header>

        <div className="season-promos__grid">
          {PROMOS.map((p) => (
            <article key={p.id} className="season-card">
              <span className="season-card__bow" aria-hidden="true" />
              <span className="season-card__tag">{p.tag}</span>
              <h3 className="season-card__title">{p.title}</h3>
              <p className="season-card__text">{p.text}</p>
              <Link to={p.to} className="season-card__cta" onClick={() => track(p.id)}>
                {p.cta} <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}

          <article className="season-card season-card--gift">
            <span className="season-card__bow" aria-hidden="true" />
            <span className="season-card__tag">Regala una beta</span>
            <h3 className="season-card__title">Invita a tu squad</h3>
            <p className="season-card__text">
              Comparte Dev4Gaming con quien siempre te recomienda juegos. Es gratis para los dos.
            </p>
            <button type="button" className="season-card__cta season-card__cta--button" onClick={handleShare}>
              Compartir enlace <span aria-hidden="true">→</span>
            </button>
            <p className="season-card__status" aria-live="polite">{shareStatus}</p>
          </article>
        </div>
      </div>
    </section>
  )
}

export default SeasonalPromos
