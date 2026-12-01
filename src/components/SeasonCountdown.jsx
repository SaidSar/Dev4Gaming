// Cuenta regresiva animada (días / horas / minutos) al siguiente hito de la
// temporada: Nochebuena → Año Nuevo → Día de Reyes. Se actualiza cada 30 s.
import { useEffect, useState } from 'react'
import { getSeasonTarget } from '../config/season'

function split(ms) {
  const total = Math.max(0, Math.floor(ms / 60000))
  return { days: Math.floor(total / 1440), hours: Math.floor((total % 1440) / 60), minutes: total % 60 }
}

const pad = (n) => String(n).padStart(2, '0')

function SeasonCountdown({ season }) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000)
    return () => clearInterval(id)
  }, [])

  const { target, label } = getSeasonTarget(season, now)
  const { days, hours, minutes } = split(target - now)

  return (
    <div className="season-countdown" role="timer" aria-label={`${label}: ${days} días, ${hours} horas y ${minutes} minutos`}>
      <p className="season-countdown__label" aria-hidden="true">{label}</p>
      <div className="season-countdown__units" aria-hidden="true">
        <span className="season-countdown__unit">
          <span key={`d${days}`} className="season-countdown__value">{pad(days)}</span>
          <span className="season-countdown__name">días</span>
        </span>
        <span className="season-countdown__unit">
          <span key={`h${hours}`} className="season-countdown__value">{pad(hours)}</span>
          <span className="season-countdown__name">horas</span>
        </span>
        <span className="season-countdown__unit">
          <span key={`m${minutes}`} className="season-countdown__value">{pad(minutes)}</span>
          <span className="season-countdown__name">min</span>
        </span>
      </div>
    </div>
  )
}

export default SeasonCountdown
