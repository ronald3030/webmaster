'use client';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import MethodologySection from '@/components/MethodologySection';
import AboutSection from '@/components/AboutSection';
import ClientsSection from '@/components/ClientsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import RevealInit from '@/components/RevealInit';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Page(){
  return (
    <>
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <MethodologySection />
      <AboutSection />
      <ClientsSection />
      <ContactSection />
      <Footer />
      <RevealInit />
      <WhatsAppButton />
    </>
  );
}


