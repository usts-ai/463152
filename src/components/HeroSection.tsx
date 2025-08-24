import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const HeroSection: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const calculateMove = (x: number, y: number, factor: number) => {
    const moveX = (window.innerWidth / 2 - x) / factor;
    const moveY = (window.innerHeight / 2 - y) / factor;
    return { x: moveX, y: moveY };
  };

  // Animation variants
  const titleVariants = {
    hidden: { opacity: 0, y: -50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const subtitleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay: 0.3, ease: "easeOut" }
    }
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, delay: 0.6 }
    },
    hover: { 
      scale: 1.05,
      boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.2)",
      transition: { duration: 0.3 }
    },
    tap: { scale: 0.95 }
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -5 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { 
        duration: 1,
        delay: 0.4,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="relative min-h-screen pt-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#007BFF]/10 via-[#40E0D0]/5 to-[#7B1FA2]/10 z-0" />
      
      {/* Animated background shapes */}
      <motion.div 
        className="absolute top-20 right-20 w-64 h-64 rounded-full bg-gradient-to-r from-[#007BFF]/20 to-[#40E0D0]/20 blur-3xl"
        animate={{
          x: calculateMove(mousePosition.x, mousePosition.y, -30).x,
          y: calculateMove(mousePosition.x, mousePosition.y, -30).y
        }}
        transition={{ type: "spring", stiffness: 50, damping: 30 }}
      />
      
      <motion.div 
        className="absolute bottom-40 left-20 w-80 h-80 rounded-full bg-gradient-to-r from-[#7B1FA2]/20 to-[#007BFF]/20 blur-3xl"
        animate={{
          x: calculateMove(mousePosition.x, mousePosition.y, -20).x,
          y: calculateMove(mousePosition.x, mousePosition.y, -20).y
        }}
        transition={{ type: "spring", stiffness: 40, damping: 30 }}
      />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 pt-20 lg:pt-32 pb-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-[#007BFF] via-[#40E0D0] to-[#7B1FA2] inline-block text-transparent bg-clip-text"
              variants={titleVariants}
              initial="hidden"
              animate="visible"
            >
              Transformez votre présence en ligne avec notre audit complet
            </motion.h1>
            
            <motion.p 
              className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl"
              variants={subtitleVariants}
              initial="hidden"
              animate="visible"
            >
              Découvrez les forces et faiblesses de votre site web et obtenez une feuille de route stratégique pour optimiser votre performance digitale.
            </motion.p>
            
            <div className="flex flex-wrap gap-4">
              <motion.button
                className="bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] text-white py-3 px-8 rounded-md font-semibold shadow-lg"
                variants={buttonVariants}
                initial="hidden"
                animate="visible"
                whileHover="hover"
                whileTap="tap"
              >
                Demander un audit gratuit
              </motion.button>
              
              <motion.a
                href="#services"
                className="inline-flex items-center justify-center py-3 px-8 rounded-md border-2 border-[#007BFF] text-[#007BFF] font-semibold hover:bg-[#007BFF]/5 transition-colors"
                variants={buttonVariants}
                initial="hidden"
                animate="visible"
                whileHover="hover"
                whileTap="tap"
              >
                Découvrir nos services
              </motion.a>
            </div>
            
            <motion.div 
              className="mt-10 flex items-center gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <div className="flex -space-x-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white overflow-hidden">
                    <img 
                      src={`https://images.unsplash.com/photo-155${i}181630-14-${i}0${i}675.jpg?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=100&w=100`} 
                      alt={`Client ${i}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-600">
                <span className="font-semibold">+150 audits</span> réalisés avec succès
              </p>
            </motion.div>
          </div>
          
          <motion.div 
            className="relative"
            variants={imageVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="relative z-10">
              <div className="bg-white p-4 rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" 
                  alt="Audit de site web" 
                  className="rounded-lg w-full h-auto"
                />
              </div>
            </div>
            
            <motion.div 
              className="absolute top-10 -right-6 md:-right-10 bg-white p-3 rounded-lg shadow-lg z-20 flex items-center gap-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
            >
              <div className="bg-green-100 p-2 rounded-full">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <p className="text-sm font-medium">Analyse SEO approfondie</p>
            </motion.div>
            
            <motion.div 
              className="absolute -bottom-4 -left-6 md:-left-10 bg-white p-3 rounded-lg shadow-lg z-20 flex items-center gap-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2, duration: 0.5 }}
            >
              <div className="bg-blue-100 p-2 rounded-full">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <p className="text-sm font-medium">Performance optimale</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Wave separator */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="text-white fill-current w-full h-20">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
