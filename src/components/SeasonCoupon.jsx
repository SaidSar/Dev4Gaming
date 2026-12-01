// Cupón de temporada en el Perfil (lo promete el popup de registro).
import { useState } from 'react'
import { trackEvent } from '../utils/track'
import '../styles/seasonCoupon.css'

function SeasonCoupon({ coupon }) {
  const [copied, setCopied] = useState(false)
  if (!coupon) return null

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(coupon.code)
      setCopied(true)
      trackEvent('coupon_copy', { coupon: coupon.code })
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="season-coupon" aria-labelledby="season-coupon-title">
      <div className="season-coupon__pct" aria-hidden="true">-{coupon.percent}%</div>
      <div className="season-coupon__body">
        <h2 id="season-coupon-title" className="season-coupon__title">Tu cupón navideño</h2>
        <p className="season-coupon__code">
          <code>{coupon.code}</code>
          <button type="button" className="season-coupon__copy" onClick={handleCopy}>
            {copied ? 'Copiado' : 'Copiar'}
          </button>
        </p>
        <p className="season-coupon__terms">
          Descuento de {coupon.percent}% en {coupon.platforms}. {coupon.terms} Vigencia: {coupon.validUntil}. {coupon.disclaimer}
        </p>
      </div>
    </section>
  )
}

export default SeasonCoupon
