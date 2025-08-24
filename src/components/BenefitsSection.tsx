import React from 'react';
import { motion } from 'framer-motion';

interface BenefitCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

const BenefitCard: React.FC<BenefitCardProps> = ({ icon, title, description, index }) => {
  return (
    <motion.div 
      className="flex flex-col md:flex-row gap-4 items-start"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <motion.div 
        className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#007BFF]/20 to-[#40E0D0]/20 rounded-lg flex items-center justify-center text-[#007BFF]"
        whileHover={{ scale: 1.05, rotate: 5 }}
      >
        {icon}
      </motion.div>
      <div>
        <h3 className="text-lg font-semibold mb-2 text-gray-800">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </motion.div>
  );
};

const BenefitsSection: React.FC = () => {
  const benefits = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      ),
      title: "Amélioration des performances",
      description: "Optimisez les temps de chargement et l'expérience utilisateur pour réduire le taux de rebond et augmenter le temps passé sur votre site."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      ),
      title: "Sécurité renforcée",
      description: "Identifiez et corrigez les vulnérabilités pour protéger vos données et maintenir la confiance de vos utilisateurs."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"></path>
        </svg>
      ),
      title: "Expérience utilisateur optimisée",
      description: "Améliorez la navigation, l'ergonomie et le design pour offrir une expérience fluide et agréable à vos visiteurs."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 11l5-5m0 0l5 5m-5-5v12"></path>
        </svg>
      ),
      title: "Meilleur référencement",
      description: "Gagnez en visibilité sur les moteurs de recherche grâce à l'optimisation de votre contenu et de votre structure technique."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      ),
      title: "Augmentation du taux de conversion",
      description: "Transformez plus de visiteurs en clients grâce à un site optimisé pour les conversions et à des parcours utilisateurs améliorés."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
        </svg>
      ),
      title: "Analyse concurrentielle",
      description: "Comprenez votre positionnement par rapport à vos concurrents et identifiez les opportunités pour vous démarquer."
    },
  ];

  const chartVariants = {
    hidden: { opacity: 0, pathLength: 0 },
    visible: { 
      opacity: 1, 
      pathLength: 1,
      transition: { 
        duration: 2,
        ease: "easeInOut" as any
      }
    }
  };

  return (
    <section id="benefits" className="py-20 bg-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <svg width="100%" height="100%" viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-5">
          <circle cx="400" cy="400" r="350" stroke="#007BFF" strokeWidth="0.5"></circle>
          <circle cx="400" cy="400" r="300" stroke="#40E0D0" strokeWidth="0.5"></circle>
          <circle cx="400" cy="400" r="250" stroke="#7B1FA2" strokeWidth="0.5"></circle>
        </svg>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.p 
              className="text-sm font-semibold text-[#007BFF] uppercase tracking-wider mb-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Pourquoi choisir notre audit
            </motion.p>
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] inline-block text-transparent bg-clip-text"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Les avantages d'un audit complet de votre site web
            </motion.h2>
            
            <motion.p 
              className="text-gray-600 text-lg mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Un audit complet vous permet d'identifier les points forts et les axes d'amélioration de votre site web pour une stratégie digitale performante.
            </motion.p>
            
            <div className="space-y-6 mb-8">
              {benefits.slice(0, 4).map((benefit, index) => (
                <BenefitCard
                  key={index}
                  icon={benefit.icon}
                  title={benefit.title}
                  description={benefit.description}
                  index={index}
                />
              ))}
            </div>
            
            <motion.div 
              className="mt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] hover:from-[#0069D9] hover:to-[#6A1B9A] text-white py-3 px-8 rounded-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Demander votre audit
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
              </a>
            </motion.div>
          </div>
          
          <div>
            <motion.div 
              className="bg-white p-6 rounded-xl shadow-xl"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h3 className="text-xl font-bold mb-6 text-gray-800">Impact d'un audit sur les performances</h3>
              
              <div className="relative h-80 w-full">
                <svg width="100%" height="100%" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Grid lines */}
                  <g className="text-gray-200">
                    <line x1="50" y1="250" x2="350" y2="250" stroke="currentColor" />
                    <line x1="50" y1="200" x2="350" y2="200" stroke="currentColor" strokeDasharray="2 2" />
                    <line x1="50" y1="150" x2="350" y2="150" stroke="currentColor" strokeDasharray="2 2" />
                    <line x1="50" y1="100" x2="350" y2="100" stroke="currentColor" strokeDasharray="2 2" />
                    <line x1="50" y1="50" x2="350" y2="50" stroke="currentColor" strokeDasharray="2 2" />
                    <line x1="50" y1="50" x2="50" y2="250" stroke="currentColor" />
                    <line x1="125" y1="250" x2="125" y2="255" stroke="currentColor" />
                    <line x1="200" y1="250" x2="200" y2="255" stroke="currentColor" />
                    <line x1="275" y1="250" x2="275" y2="255" stroke="currentColor" />
                    <line x1="350" y1="250" x2="350" y2="255" stroke="currentColor" />
                  </g>
                  
                  {/* Chart labels */}
                  <text x="45" y="45" className="text-xs" fill="#6B7280" textAnchor="end">100%</text>
                  <text x="45" y="95" className="text-xs" fill="#6B7280" textAnchor="end">80%</text>
                  <text x="45" y="145" className="text-xs" fill="#6B7280" textAnchor="end">60%</text>
                  <text x="45" y="195" className="text-xs" fill="#6B7280" textAnchor="end">40%</text>
                  <text x="45" y="245" className="text-xs" fill="#6B7280" textAnchor="end">20%</text>
                  
                  <text x="125" y="270" className="text-xs" fill="#6B7280" textAnchor="middle">1 mois</text>
                  <text x="200" y="270" className="text-xs" fill="#6B7280" textAnchor="middle">2 mois</text>
                  <text x="275" y="270" className="text-xs" fill="#6B7280" textAnchor="middle">3 mois</text>
                  <text x="350" y="270" className="text-xs" fill="#6B7280" textAnchor="middle">4 mois</text>
                  
                  {/* Chart title */}
                  <text x="200" y="20" className="text-sm font-medium" fill="#111827" textAnchor="middle">Évolution après audit</text>
                  
                  {/* Line charts */}
                  <motion.path 
                    d="M50,180 C90,170 100,140 125,135 C150,130 180,90 200,80 C220,70 240,60 275,50 C310,40 325,40 350,30" 
                    stroke="#007BFF" 
                    strokeWidth="3" 
                    fill="none"
                    variants={chartVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  />
                  
                  <motion.path 
                    d="M50,200 C90,195 100,190 125,185 C150,180 180,140 200,130 C220,120 240,110 275,90 C310,80 325,70 350,65" 
                    stroke="#40E0D0" 
                    strokeWidth="3" 
                    fill="none"
                    variants={chartVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                  />
                  
                  <motion.path 
                    d="M50,220 C90,210 100,205 125,190 C150,180 180,170 200,150 C220,140 240,120 275,110 C310,100 325,90 350,85" 
                    stroke="#7B1FA2" 
                    strokeWidth="3" 
                    fill="none"
                    variants={chartVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: 1 }}
                  />
                </svg>
                
                <div className="absolute bottom-0 left-0 w-full">
                  <div className="flex justify-center space-x-6 mt-4">
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-[#007BFF] mr-2"></div>
                      <span className="text-sm text-gray-600">SEO</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-[#40E0D0] mr-2"></div>
                      <span className="text-sm text-gray-600">UX</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-[#7B1FA2] mr-2"></div>
                      <span className="text-sm text-gray-600">Performances</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.slice(4).map((benefit, index) => (
                <BenefitCard
                  key={index + 4}
                  icon={benefit.icon}
                  title={benefit.title}
                  description={benefit.description}
                  index={index + 4}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
