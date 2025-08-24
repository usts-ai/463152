import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import ServicesSection from '../components/ServicesSection';
import ProcessSection from '../components/ProcessSection';
import BenefitsSection from '../components/BenefitsSection';
import CallToAction from '../components/CallToAction';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#007BFF] via-[#40E0D0] to-[#7B1FA2] bg-opacity-5">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <ProcessSection />
        <BenefitsSection />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
