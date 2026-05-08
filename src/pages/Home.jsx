import React from 'react'
import FrontPageBanner from '../components/FrontPageBanner'
import Header from '../components/Header'
import Features from '../components/Features'
import Footer from '../components/Footer'
import About from '../components/About'

function Home() {
  return (
    <div>
      <Header />
      <FrontPageBanner />
      <Features />
      <About />
      <Footer />
    </div>
  )
}

export default Home