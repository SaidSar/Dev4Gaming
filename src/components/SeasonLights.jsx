// Serie de luces navideñas colgando bajo el navbar (decorativa, aria-hidden).
// 5 colores en ciclo: rojo, dorado, verde, azul de marca y morado de marca.
const BULBS = 28
const COLORS = ['red', 'gold', 'green', 'blue', 'purple']

function SeasonLights() {
  return (
    <div className="season-lights" aria-hidden="true">
      <svg className="season-lights__wire" viewBox="0 0 1000 20" preserveAspectRatio="none">
        <path
          d="M0 4 Q 17.9 16 35.7 4 T 71.4 4 T 107.1 4 T 142.9 4 T 178.6 4 T 214.3 4 T 250 4 T 285.7 4 T 321.4 4 T 357.1 4 T 392.9 4 T 428.6 4 T 464.3 4 T 500 4 T 535.7 4 T 571.4 4 T 607.1 4 T 642.9 4 T 678.6 4 T 714.3 4 T 750 4 T 785.7 4 T 821.4 4 T 857.1 4 T 892.9 4 T 928.6 4 T 964.3 4 T 1000 4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {Array.from({ length: BULBS }, (_, i) => (
        <span
          key={i}
          className={`season-lights__bulb season-lights__bulb--${COLORS[i % COLORS.length]}`}
          style={{ left: `${((i + 0.5) / BULBS) * 100}%`, animationDelay: `${(i % 7) * 0.35}s` }}
        />
      ))}
    </div>
  )
}

export default SeasonLights
