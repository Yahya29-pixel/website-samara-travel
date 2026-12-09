import React from 'react';
import { AboutSection } from './components/AboutSection';
import { AdvantagesSection } from './components/AdvantagesSection';
import { DestinationsSection } from './components/DestinationsSection';
import { FaqAndConsultationSection } from './components/FaqAndConsultationSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HajjSection } from './components/HajjSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { TestimonialsSection } from './components/TestimonialsSection';
import { UmrahPackagesSection } from './components/UmrahPackagesSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3E9] text-[#123D32]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AdvantagesSection />
        <UmrahPackagesSection />
        <HajjSection />
        <DestinationsSection />
        <AboutSection />
        <TestimonialsSection />
        <GallerySection />
        <FaqAndConsultationSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
