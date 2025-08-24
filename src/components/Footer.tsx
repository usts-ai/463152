import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerLinks = [
    {
      title: "Services",
      links: [
        "Audit technique",
        "Audit UX/UI",
        "Audit SEO",
        "Audit fonctionnel",
        "Audit complet"
      ]
    },
    {
      title: "Entreprise",
      links: [
        "À propos",
        "Équipe",
        "Témoignages",
        "Blog",
        "Carrières"
      ]
    },
    {
      title: "Ressources",
      links: [
        "Guide SEO",
        "Optimisation UX",
        "Checklist technique",
        "Webinaires",
        "Études de cas"
      ]
    },
    {
      title: "Légal",
      links: [
        "Mentions légales",
        "Politique de confidentialité",
        "CGV",
        "RGPD",
        "Cookies"
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-6 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#007BFF] via-[#40E0D0] to-[#7B1FA2]"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#007BFF]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#7B1FA2]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div 
            className="lg:col-span-2"
            variants={childVariants}
          >
            <div className="mb-6">
              <h2 className="text-2xl font-bold">
                <span className="text-[#007BFF]">Audit</span>
                <span className="text-[#40E0D0]">Web</span>
              </h2>
              <p className="mt-4 text-gray-400">
                Transformez votre présence en ligne grâce à notre expertise en audit et refonte de sites web. Nous analysons en profondeur votre site pour identifier les opportunités d'optimisation.
              </p>
            </div>
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Suivez-nous</h3>
              <div className="flex space-x-4">
                {['facebook', 'twitter', 'linkedin', 'instagram'].map((social) => (
                  <motion.a 
                    key={social} 
                    href="#" 
                    className="bg-gray-800 hover:bg-gray-700 transition-colors p-2 rounded-full"
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-white">{social[0].toUpperCase()}</span>
                  </motion.a>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Contactez-nous</h3>
              <p className="text-gray-400 mb-1">contact@auditweb.fr</p>
              <p className="text-gray-400">+33 (0)1 23 45 67 89</p>
            </div>
          </motion.div>
          
          {footerLinks.map((column, columnIndex) => (
            <motion.div 
              key={column.title}
              variants={childVariants}
              transition={{ delay: 0.1 * columnIndex }}
            >
              <h3 className="text-lg font-semibold mb-4">{column.title}</h3>
              <ul className="space-y-2">
                {column.links.map((link, linkIndex) => (
                  <motion.li 
                    key={linkIndex}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <a href="#" className="text-gray-400 hover:text-[#40E0D0] transition-colors">
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <p>© {new Date().getFullYear()} AuditWeb. Tous droits réservés.</p>
          <motion.div 
            className="flex flex-wrap justify-center gap-4 mt-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1 }}
          >
            <a href="#" className="hover:text-[#40E0D0] transition-colors">Mentions légales</a>
            <span>|</span>
            <a href="#" className="hover:text-[#40E0D0] transition-colors">Politique de confidentialité</a>
            <span>|</span>
            <a href="#" className="hover:text-[#40E0D0] transition-colors">Plan du site</a>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Back to top button */}
      <motion.a 
        href="#" 
        className="absolute right-10 bottom-10 w-12 h-12 bg-[#007BFF] hover:bg-[#0069D9] rounded-full flex items-center justify-center shadow-lg"
        whileHover={{ y: -5 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.2 }}
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
        </svg>
      </motion.a>
    </footer>
  );
};

export default Footer;
