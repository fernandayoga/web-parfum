import React from 'react'

export default function Why(){
  return (
    <section className="why container">
      <h2>Kenapa Yogz?</h2>
      <div className="why-grid">
        <div className="card">
          <i className="fa fa-star fa-2x" />
          <h3>Karakter Unik</h3>
          <p>Setiap parfum dirancang dengan karakter yang berbeda sehingga Anda dapat mengekspresikan siapa diri Anda.</p>
        </div>
        <div className="card">
          <i className="fa fa-leaf fa-2x" />
          <h3>Bahan Pilihan</h3>
          <p>Kualitas bahan terpilih untuk daya tahan aroma yang optimal tanpa meninggalkan kesan berlebihan.</p>
        </div>
        <div className="card">
          <i className="fa fa-heart fa-2x" />
          <h3>Desain Minimal</h3>
          <p>Desain kemasan yang sederhana dan elegan, cocok untuk hadiah dan koleksi personal.</p>
        </div>
      </div>
    </section>
  )
}
