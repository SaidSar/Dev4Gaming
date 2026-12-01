// Nieve decorativa (solo CSS). aria-hidden, sin eventos de puntero y apagada
// con prefers-reduced-motion. Posiciones fijas para que el render sea estable.
const FLAKES = [
  [4, 0, 9, 3], [11, 4, 12, 4], [18, 2, 10, 2], [26, 6, 14, 5], [33, 1, 11, 3],
  [41, 5, 13, 4], [48, 3, 9, 2], [56, 7, 12, 5], [63, 2, 10, 3], [70, 6, 15, 4],
  [77, 1, 11, 2], [84, 4, 13, 5], [91, 3, 10, 3], [97, 5, 12, 4],
] // [left %, delay s, duración s, tamaño px]

function SeasonalSnow() {
  return (
    <div className="season-snow" aria-hidden="true">
      {FLAKES.map(([left, delay, duration, size], i) => (
        <span
          key={i}
          className="season-snow__flake"
          style={{
            left: `${left}%`,
            width: size,
            height: size,
            animationDelay: `-${delay}s`,
            animationDuration: `${duration}s`,
          }}
        />
      ))}
    </div>
  )
}

export default SeasonalSnow
