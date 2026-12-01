// Franja global de la temporada (bajo el navbar). Se oculta con × en la sesión.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getSeasonCountdown } from '../config/season'
import { trackEvent } from '../utils/track'
import '../styles/seasonal.css'

const CLOSED_KEY = 'd4g_season_banner_closed'

function wasClosed() {
  try {
    return sessionStorage.getItem(CLOSED_KEY) === '1'
  } catch {
    return false
  }
}

function SeasonalBanner({ season }) {
  const [closed, setClosed] = useState(wasClosed)
  if (!season || closed) return null

  const { label } = getSeasonCountdown(season)

  function handleClose() {
    setClosed(true)
    trackEvent('season_banner_dismiss', { season: season.campaign })
    try {
      sessionStorage.setItem(CLOSED_KEY, '1')
    } catch {
      // Sin sessionStorage: solo se oculta hasta recargar
    }
  }

  return (
    <aside className="season-banner" aria-label={season.name}>
      <div className="container season-banner__inner">
        <p className="season-banner__text">
          <span className="season-banner__flake" aria-hidden="true">❄</span>
          <strong>{season.name}:</strong>
          <span className="season-banner__countdown">{label}.</span>
          <Link
            to="/games"
            className="season-banner__link"
            onClick={() => trackEvent('season_cta_click', { season: season.campaign, cta: 'catalogo', placement: 'season_banner' })}
          >
            Juega betas gratis <span aria-hidden="true">→</span>
          </Link>
        </p>
        <button
          type="button"
          className="season-banner__close"
          onClick={handleClose}
          aria-label="Cerrar aviso de temporada"
        >
          ×
        </button>
      </div>
    </aside>
  )
}

export default SeasonalBanner
