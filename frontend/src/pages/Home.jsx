import React from 'react'
import Hero from '../components/Hero'
import HowItWorks from '../components/HowItWorks'
import FindBySpeciality from '../components/FindBySpeciality'
import About from '../components/About'
import ServicesSection from '../components/Services'
import Features from '../components/Features'
import FAQSection from '../components/Faq'
import Testimonials from '../components/Testimonials'
const Home = () => {
  return (
    <div>

      <Hero />
      <HowItWorks/>
      <FindBySpeciality/>
      <About/>
      <ServicesSection/>
      <Features/>
      <FAQSection/>
      <Testimonials/>
    </div>
  )
}

export default Home