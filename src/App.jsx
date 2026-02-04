import React from 'react'
import Hero from './components/Hero'
import Why from './components/Why'
import ProductList from './components/ProductList'
import CTA from './components/CTA'
import SocialProof from './components/SocialProof'
import TestimonialForm from './components/TestimonialForm'

export default function App(){
  return (
    <div className="app">
      <Hero />
      <Why />
      <ProductList />
      <SocialProof />
      
      <footer className="footer">
        <div className="footer-body container">
          <div className="footer-cta">
            <CTA compact={true} />
          </div>
          <div className="footer-meta">
            <p>© {new Date().getFullYear()} Yogzzzz Parfume</p>
            <p className="footer-note">Dapatkan parfum karakter kami — untuk pembelian chat via WhatsApp.</p>
            <div style={{marginTop:'1rem'}}>
              
            </div>
          </div>
          
        </div>
       
      </footer>
    </div>
  )
}
