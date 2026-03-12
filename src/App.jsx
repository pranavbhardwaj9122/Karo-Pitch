import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero';
import About from './components/About';
import HowItWorks from './components/HowItWorks';
import Categories from './components/Categories';
import Investors from './components/Investors';
import FeaturedStartups from './components/FeaturedStartups';
import AboutKaroStartup from './components/AboutKaroStartup';
import FooterCTA from './components/FooterCTA';
const App = () => {
  return (
    <div className='min-h-screen bg-white'>
        <Navbar />
        <main>
            <Hero />
            <About />
            <HowItWorks />
            <Categories />
            <Investors />
            <FeaturedStartups />
            <AboutKaroStartup />
            <FooterCTA />
        </main>
    </div>
  )
}

export default App

