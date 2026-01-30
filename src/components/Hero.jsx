import React from 'react'
import heroImage from '../assets/heroImage.png'

export default function Hero(){
  return (
    <section className="hero">
      <div className="container hero-grid">
        {/* TEXT */}
        <div className="hero-content">
          <h1 className="title">Yogz Parfume — Wewangian dengan Karakter</h1>
          <p className="subtitle">
            Parfum eksklusif yang punya cerita dan karakter kuat.
            Temukan aroma yang membuat Anda berbeda.
          </p>
          <div className="hero-actions">
            <a className="btn primary" href="#products">Lihat Produk</a>
            <a
              className="btn outline"
              href="https://wa.me/6287714066934?text=Halo%20Yogz%20Parfume%2C%20saya%20ingin%20mengetahui%20lebih%20lanjut%20tentang%20produk%20Anda"
            >
              Hubungi Kami
            </a>
          </div>
        </div>

        {/* IMAGE */}
        <div className="hero-image">
          <img src={heroImage} alt="Yogz Parfume" />
        </div>
      </div>
    </section>
  )
}
