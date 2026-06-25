import { lazy, Suspense } from 'react';
import Header from '../components/Header';
import HeroPetWarmth from '../components/HeroPetWarmth';
import FeaturesBenefitsGrid from '../components/FeaturesBenefitsGrid';
import TestimonialsCarousel from '../components/TestimonialsCarousel';
import PetGallery from '../components/PetGallery';
import PricingPlans from '../components/PricingPlans';
import ContactLeadForm from '../components/ContactLeadForm';
import Footer from '../components/Footer';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

const FOOTER_LINKS = [
  { label: 'Privacy', href: '#privacy' },
  { label: 'Terms', href: '#terms' },
];

function Home() {
  function handleCtaClick() {
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen bg-[#FFF7EC] flex flex-col">
      <Header navLinks={NAV_LINKS} />
      <main className="flex-1 flex flex-col">
        <HeroPetWarmth
          headline="Warm Care for Your Beloved Pet"
          subheadline="Trusted, cozy, and professional pet care services tailored with love. Your furry family member deserves the very best — every single day."
          ctaLabel="Book a Cozy Pet Service"
        />
        <FeaturesBenefitsGrid />
        <TestimonialsCarousel />
        <PetGallery />
        <PricingPlans />
        <ContactLeadForm />
      </main>
      <Footer footerLinks={FOOTER_LINKS} />
    </div>
  );
}

export default Home;
