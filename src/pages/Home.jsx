import React from 'react'
import FrontPageBanner from '../components/FrontPageBanner'
import Header from '../components/Header'
import Features from '../components/Features'
import Footer from '../components/Footer'
import About from '../components/About'

function Home() {
  return (
    <div>
        <FrontPageBanner />
        <Features />
        <About />
        <Footer />
        <Header pos="fixed" />
    </div>
  )
}

export default Home