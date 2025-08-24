import React from 'react';
import { motion } from 'framer-motion';

interface ProcessStepProps {
  number: number;
  title: string;
  description: string;
  delay: number;
}

const ProcessStep: React.FC<ProcessStepProps> = ({ number, title, description, delay }) => {
  return (
    <motion.div 
      className="flex flex-col md:flex-row items-start gap-4"
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
    >
      <motion.div 
        className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0] flex items-center justify-center text-white font-bold text-lg shadow-lg"
        whileHover={{ scale: 1.1, rotate: 10 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        {number}
      </motion.div>
      <div>
        <h4 className="text-xl font-bold mb-2 text-gray-800">{title}</h4>
        <p className="text-gray-600">{description}</p>
      </div>
    </motion.div>
  );
};

const ProcessSection: React.FC = () => {
  const processSteps = [
    {
      number: 1,
      title: "Analyse initiale",
      description: "Collecte des données et analyse des performances actuelles de votre site web pour établir un diagnostic précis."
    },
    {
      number: 2,
      title: "Élaboration des recommandations",
      description: "Identification des axes d'amélioration et élaboration de recommandations stratégiques pour optimiser votre présence en ligne."
    },
    {
      number: 3,
      title: "Présentation des résultats",
      description: "Présentation détaillée des résultats de l'audit et discussion des recommandations avec votre équipe."
    },
    {
      number: 4,
      title: "Plan de refonte",
      description: "Élaboration d'un plan de refonte détaillé incluant les budgets et les délais pour l'implémentation des améliorations."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="process" className="py-20 bg-gray-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#007BFF]/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#40E0D0]/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p 
            className="text-sm font-semibold text-[#007BFF] uppercase tracking-wider mb-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Notre méthodologie
          </motion.p>
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] inline-block text-transparent bg-clip-text"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Un processus d'audit rigoureux et efficace
          </motion.h2>
          <motion.p 
            className="text-gray-600 text-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Découvrez comment nous procédons pour analyser en profondeur votre site web et vous proposer les meilleures solutions.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="space-y-10">
              {processSteps.map((step, index) => (
                <ProcessStep 
                  key={index}
                  number={step.number}
                  title={step.title}
                  description={step.description}
                  delay={0.1 * index}
                />
              ))}
            </div>
          </div>

          <div>
            <motion.div 
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="bg-white p-2 rounded-xl shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600" 
                  alt="Processus d'audit" 
                  className="rounded-lg w-full h-auto"
                />
              </div>

              {/* Stats cards overlaid on image */}
              <motion.div 
                className="absolute top-6 -right-6 bg-white p-4 rounded-lg shadow-lg"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
                whileHover={{ y: -5 }}
              >
                <h4 className="font-bold text-gray-900">+89%</h4>
                <p className="text-sm text-gray-600">Amélioration SEO</p>
              </motion.div>

              <motion.div 
                className="absolute -bottom-6 left-10 bg-white p-4 rounded-lg shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.5 }}
                whileHover={{ y: -5 }}
              >
                <h4 className="font-bold text-gray-900">+65%</h4>
                <p className="text-sm text-gray-600">Conversion</p>
              </motion.div>

              <motion.div 
                className="absolute top-1/2 -left-6 transform -translate-y-1/2 bg-white p-4 rounded-lg shadow-lg"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 0.5 }}
                whileHover={{ y: -5 }}
              >
                <h4 className="font-bold text-gray-900">-42%</h4>
                <p className="text-sm text-gray-600">Taux de rebond</p>
              </motion.div>
            </motion.div>

            <motion.div 
              className="mt-16 p-6 bg-white rounded-xl shadow-lg border border-gray-100"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              <h3 className="text-xl font-bold mb-4 text-gray-800">Ils nous font confiance</h3>
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <motion.div 
                    key={i} 
                    className="flex items-center justify-center p-2 bg-gray-50 rounded-lg h-12"
                    variants={itemVariants}
                  >
                    <div className="text-sm font-medium text-gray-500">Client {i}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
