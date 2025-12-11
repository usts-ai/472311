import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'LinkedIn', icon: '💼', href: '#' },
    { name: 'Instagram', icon: '📷', href: '#' },
    { name: 'Dribbble', icon: '🎨', href: '#' },
    { name: 'Behance', icon: '✨', href: '#' },
  ];

  const footerLinks = {
    Services: ['Identité Visuelle', 'Design UX/UI', 'Boutique Shopify', 'Développement'],
    Portfolio: ['Tous les projets', 'E-commerce', 'Branding', 'Applications'],
    Entreprise: ['À propos', 'Équipe', 'Carrières', 'Blog'],
    Légal: ['Mentions légales', 'Politique de confidentialité', 'CGV', 'Cookies'],
  };

  return (
    <footer className="relative border-t border-white/10 bg-black/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-300 to-blue-300 bg-clip-text text-transparent mb-4">
                Design Studio
              </h3>
              <p className="text-white/70 text-sm sm:text-base leading-relaxed max-w-md">
                Créateurs d'identités visuelles fortes et de designs modernes qui
                propulsent les marques vers le succès.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex space-x-4"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-xl hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          </div>

          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              <h4 className="text-white font-semibold mb-4 text-sm sm:text-base">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <motion.button
                      whileHover={{ x: 5 }}
                      className="text-white/60 hover:text-white text-sm transition-colors duration-300 bg-transparent border-none cursor-pointer text-left p-0"
                    >
                      {link}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center"
        >
          <p className="text-white/60 text-sm text-center sm:text-left mb-4 sm:mb-0">
            © {new Date().getFullYear()} Design Studio. Tous droits réservés.
          </p>
          <div className="flex space-x-6 text-sm">
            <button className="text-white/60 hover:text-white transition-colors bg-transparent border-none cursor-pointer">
              Mentions légales
            </button>
            <button className="text-white/60 hover:text-white transition-colors bg-transparent border-none cursor-pointer">
              Confidentialité
            </button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
