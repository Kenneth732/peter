import React from 'react'
import HeroPage from './HeroPage'
import FeaturedCollection from '../components/FeaturedCollection'
import PromotionalBanners from '../components/PromotionalBanners'
import ValueProposition from '../components/ValueProposition'
import Testimonials from '../components/Testimonials'
import NewsletterSignup from '../components/NewsletterSignup'

const HomePage = () => {
  return (
    <div>
      <HeroPage />
      <FeaturedCollection />
      <FeaturedCollection/>
      <PromotionalBanners />
      <ValueProposition />
      <Testimonials />
      <NewsletterSignup />
    </div>
  )
}

export default HomePage
