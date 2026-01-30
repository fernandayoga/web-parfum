import React from 'react'

export default function CTA({ compact=false }){
  const btnClass = `btn primary ${compact ? '' : 'large'}`
  const phone = import.meta.env.VITE_WHATSAPP_NUMBER || '6287714066934'
  const href = `https://wa.me/${phone}?text=${encodeURIComponent('Halo Yogz Parfume, saya ingin membeli produk')}`

  return (
    <section className={`cta ${compact ? 'cta-compact' : 'container'}`}>
      <h2>Siap Menemukan Aroma Anda?</h2>
      <p>Jangan tunggu lagi. Klik tombol beli untuk chat dan dapatkan rekomendasi cepat.</p>
      <a className={btnClass} href={href}>Beli Sekarang via WhatsApp</a>
    </section>
  )
}
