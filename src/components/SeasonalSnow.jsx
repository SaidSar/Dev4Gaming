// Nieve decorativa (solo CSS) en 3 capas de profundidad: lejos (pequeña y
// lenta), media y cerca (copos ❄ con giro). aria-hidden, sin eventos de puntero
// y apagada con prefers-reduced-motion. Posiciones fijas: render estable.
const FLAKES = [
  // [capa, left %, delay s, duración s, tamaño px]
  ['far', 3, 0, 18, 4], ['far', 9, 6, 20, 3], ['far', 15, 2, 17, 4], ['far', 22, 9, 21, 3],
  ['far', 30, 4, 19, 4], ['far', 37, 11, 18, 3], ['far', 44, 1, 22, 4], ['far', 52, 7, 19, 3],
  ['far', 59, 3, 20, 4], ['far', 66, 10, 18, 3], ['far', 73, 5, 21, 4], ['far', 81, 8, 17, 3],
  ['far', 88, 2, 20, 4], ['far', 95, 12, 19, 3],
  ['mid', 6, 3, 12, 7], ['mid', 18, 0, 13, 6], ['mid', 27, 5, 11, 8], ['mid', 40, 2, 14, 6],
  ['mid', 55, 6, 12, 7], ['mid', 63, 1, 13, 8], ['mid', 77, 4, 11, 6], ['mid', 90, 7, 14, 7],
  ['near', 12, 2, 9, 14], ['near', 34, 5, 10, 12], ['near', 58, 0, 9, 16], ['near', 83, 3, 10, 13],
]

function SeasonalSnow() {
  return (
    <div className="season-snow" aria-hidden="true">
      {FLAKES.map(([layer, left, delay, duration, size], i) => (
        <span
          key={i}
          className={`season-snow__flake season-snow__flake--${layer}`}
          style={{
            left: `${left}%`,
            fontSize: size,
            width: size,
            height: size,
            animationDelay: `-${delay}s, -${delay}s`,
            animationDuration: `${duration}s, ${duration / 3}s`,
          }}
        >
          {layer === 'near' ? '❄' : null}
        </span>
      ))}
    </div>
  )
}

export default SeasonalSnow
