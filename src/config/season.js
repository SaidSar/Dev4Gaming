// Temporadas de marketing (campañas estacionales con fecha de inicio y fin).
// La temporada activa la decide la fecha local del visitante; fuera de rango
// el sitio vuelve solo a su diseño normal, sin tocar código.
//
// Vista previa para demos o revisiones fuera de fecha:
//   ?temporada=navidad  fuerza la temporada (se guarda en la sesión)
//   ?temporada=off      la apaga en la sesión

const OVERRIDE_PARAM = 'temporada'
const OVERRIDE_KEY   = 'd4g_season_override'

export const SEASONS = {
  navidad: {
    id:         'navidad',
    campaign:   'navidad_2026',          // utm_campaign y parámetro `season` de GA4
    // Mes base 0: 1 dic 2026 00:00 → 6 ene 2027 23:59:59 (Día de Reyes, MX)
    start:      new Date(2026, 11, 1, 0, 0, 0),
    end:        new Date(2027, 0, 6, 23, 59, 59),
    christmas:  new Date(2026, 11, 24, 0, 0, 0), // Nochebuena
    newYear:    new Date(2027, 0, 1, 0, 0, 0),
    name:       'Temporada Indie Navideña',
    heroBadge:  'Navidad indie · betas gratis',
    // Reel del hero solo durante la temporada (se mezcla sobre HERO_CAMPAIGN
    // de Landing.jsx). Video "posada gamer" generado con IA + edición; 720x1280.
    heroCampaign: {
      sources: [
        { src: '/media/dev4gaming-navidad.webm', type: 'video/webm' },
        { src: '/media/dev4gaming-navidad.mp4',  type: 'video/mp4' },
      ],
      posterSrc:  '/media/dev4gaming-navidad-poster.jpg',
      videoLabel: 'Video navideño de Dev4Gaming: posada gamer probando betas indie',
      gameId:     'c488836d-da2f-401c-9ba7-5d9531076764', // Neon Drift
      gameTitle:  'Neon Drift',
      caption:    'Posada gamer con Neon Drift',
      duration:   '0:21',
      reviewHref: '/juego/c488836d-da2f-401c-9ba7-5d9531076764',
    },
    // Cupón de bienvenida (popup de registro + Perfil). Propuesta de campaña
    // del proyecto académico: NO existe convenio con estas tiendas, por eso
    // `disclaimer` se muestra siempre junto a la oferta. Sin logos de marcas.
    coupon: {
      code:       'NAVIDAD15',
      percent:    15,
      platforms:  'Steam, Microsoft Store y más',
      validUntil: '31 de marzo de 2027',
      terms:      'Un uso por cuenta.',
      disclaimer: 'Promoción de demostración del proyecto académico Dev4Gaming; sin convenio con Valve ni Microsoft.',
    },
  },
}

function readOverride() {
  let value = null
  try {
    value = new URLSearchParams(window.location.search).get(OVERRIDE_PARAM)
    if (value) sessionStorage.setItem(OVERRIDE_KEY, value)
    else value = sessionStorage.getItem(OVERRIDE_KEY)
  } catch {
    // sessionStorage bloqueado: solo cuenta el parámetro de la URL actual
  }
  return value?.toLowerCase() ?? null
}

/**
 * Temporada vigente o null.
 * @param {Date} now
 * @returns {typeof SEASONS.navidad | null}
 */
export function getActiveSeason(now = new Date()) {
  const override = typeof window !== 'undefined' ? readOverride() : null
  if (override === 'off') return null
  if (override && SEASONS[override]) return SEASONS[override]

  return Object.values(SEASONS).find((s) => now >= s.start && now <= s.end) ?? null
}

const DAY_MS = 24 * 60 * 60 * 1000

/**
 * Próximo hito de la temporada para la cuenta regresiva animada.
 * @returns {{ target: Date, label: string }}
 */
export function getSeasonTarget(season, now = new Date()) {
  if (now < season.christmas) return { target: season.christmas, label: 'Nochebuena en' }
  if (now < season.newYear)   return { target: season.newYear,   label: 'Año Nuevo en' }
  return { target: season.end, label: 'La temporada termina en' }
}

function daysUntil(target, now) {
  return Math.max(0, Math.ceil((target - now) / DAY_MS))
}

/**
 * Texto de cuenta regresiva según la fase de la temporada navideña.
 * @returns {{ phase: 'navidad'|'nochebuena'|'fin-de-ano'|'reyes', label: string }}
 */
export function getSeasonCountdown(season, now = new Date()) {
  if (now < season.christmas) {
    const d = daysUntil(season.christmas, now)
    return { phase: 'navidad', label: d === 1 ? 'Falta 1 día para Nochebuena' : `Faltan ${d} días para Nochebuena` }
  }
  if (now < new Date(season.christmas.getTime() + 2 * DAY_MS)) {
    return { phase: 'nochebuena', label: '¡Feliz Navidad! Hoy es buen día para estrenar una beta' }
  }
  if (now < season.newYear) {
    const d = daysUntil(season.newYear, now)
    return { phase: 'fin-de-ano', label: d === 1 ? 'Falta 1 día para Año Nuevo' : `Faltan ${d} días para Año Nuevo` }
  }
  const d = daysUntil(season.end, now)
  return { phase: 'reyes', label: d <= 1 ? 'Último día de la temporada' : `La temporada termina en ${d} días (Día de Reyes)` }
}
