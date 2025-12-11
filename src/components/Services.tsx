import React from 'react';
import { motion } from 'framer-motion';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Identité Visuelle',
      description: 'Création de logos uniques, chartes graphiques complètes et identités de marque impactantes qui reflètent votre essence.',
      icon: '🎨',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Design UX/UI',
      description: "Conception d'interfaces utilisateur intuitives et esthétiques pour une expérience utilisateur exceptionnelle.",
      icon: '💻',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Boutique Shopify',
      description: 'Design et optimisation de boutiques Shopify performantes, avec une interface moderne et des conversions optimisées.',
      icon: '🛍️',
      gradient: 'from-pink-500 to-rose-500',
    },
    {
      title: 'Développement E-commerce',
      description: 'Intégration technique complète, personnalisation avancée et optimisation des performances pour votre boutique en ligne.',
      icon: '⚡',
      gradient: 'from-cyan-500 to-blue-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <section
      id="services"
      className="py-20 sm:py-24 lg:py-32 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-900/10 to-black" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-300 bg-clip-text text-transparent">
              Nos Services
            </span>
          </h2>
          <p className="text-white/70 text-lg sm:text-xl max-w-2xl mx-auto">
            Des solutions complètes pour transformer votre vision en réalité digitale
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              transition={{ duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl rounded-2xl bg-gradient-to-r from-purple-500/50 to-pink-500/50" />
              <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 h-full hover:border-white/20 transition-all duration-300">
                <div className={`text-5xl mb-4 inline-block p-4 rounded-xl bg-gradient-to-r ${service.gradient} bg-opacity-20`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-white">
                  {service.title}
                </h3>
                <p className="text-white/70 text-base sm:text-lg leading-relaxed">
                  {service.description}
                </p>
                <motion.div
                  className="mt-6 flex items-center text-purple-400 font-semibold"
                  whileHover={{ x: 5 }}
                >
                  En savoir plus
                  <svg
                    className="w-5 h-5 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
