"use strict";

import Hero from '../components/Hero';
import ServicesSection from '../components/ServicesSection';
import HowItWorks from '../components/HowItWorks';
import Testimonials from '../components/Testimonials';
import FAQPreview from '../components/FAQPreview';
import '../styles/home.css';

export const metadata = {
  title: 'Laundry Service in Salem, Tamil Nadu | LaundryCo - Fresh & Clean',
  description: 'Professional laundry and dry cleaning services in Salem. We pick up, clean, and deliver your clothes in 24 hours. Schedule your pickup today!',
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <HowItWorks />
      <Testimonials />
      <FAQPreview />
    </>
  );
}
