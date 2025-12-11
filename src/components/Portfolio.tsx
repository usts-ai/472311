import React from 'react';
import { motion } from 'framer-motion';

const Portfolio: React.FC = () => {
  const projects = [
    {
      title: 'Boutique Mode Premium',
      category: 'E-commerce',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
      description: 'Design moderne et élégant pour une marque de mode haut de gamme',
    },
    {
      title: 'Application Fintech',
      category: 'UX/UI Design',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      description: 'Interface intuitive pour une application bancaire innovante',
    },
    {
      title: 'Identité Marque Tech',
      category: 'Branding',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
      description: 'Identité visuelle complète pour une startup technologique',
    },
    {
      title: 'Boutique Artisanale',
      category: 'Shopify',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
      description: 'Boutique en ligne optimisée pour un artisan créateur',
    },
    {
      title: 'Plateforme E-learning',
      category: 'UX/UI Design',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
      description: 'Design éducatif moderne et engageant',
    },
    {
      title: 'Marque Lifestyle',
      category: 'Branding',
      image: 'https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=800&q=80',
      description: 'Charte graphique complète pour une marque lifestyle',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
    },
  };

  return (
    <section
      id="portfolio"
      className="py-20 sm:py-24 lg:py-32 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black via-pink-900/10 to-black" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-pink-400 to-purple-300 bg-clip-text text-transparent">
              Portfolio
            </span>
          </h2>
          <p className="text-white/70 text-lg sm:text-xl max-w-2xl mx-auto">
            Découvrez nos réalisations et laissez-vous inspirer
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              transition={{ duration: 0.5, ease: [0.6, -0.05, 0.01, 0.99] }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent z-10" />
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />
              
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 sm:h-80 object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 z-30 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block px-3 py-1 bg-purple-500/80 backdrop-blur-sm rounded-full text-sm font-semibold mb-2">
                  {project.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-white/80 text-sm sm:text-base">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 border-2 border-white/30 rounded-full font-semibold text-lg hover:border-white/60 hover:bg-white/5 transition-all duration-300"
          >
            Voir tous les projets
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
