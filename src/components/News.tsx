import React from 'react';
import { motion } from 'framer-motion';

const News: React.FC = () => {
  const news = [
    {
      title: 'Nouveau partenariat stratégique annoncé',
      date: '15 Mars 2024',
      category: 'Actualité',
      excerpt:
        'Sport Project signe un partenariat majeur avec une fédération internationale pour développer des projets innovants.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80',
    },
    {
      title: 'Lancement du programme de formation 2024',
      date: '10 Mars 2024',
      category: 'Formation',
      excerpt:
        'Découvrez notre nouveau programme de formation certifié pour les professionnels du sport, avec des modules pratiques et innovants.',
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80',
    },
    {
      title: 'Succès retentissant du dernier événement',
      date: '5 Mars 2024',
      category: 'Événement',
      excerpt:
        'Plus de 1000 participants ont rejoint notre dernier événement sportif, créant une expérience mémorable pour tous.',
      image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600&q=80',
    },
  ];

  return (
    <section
      id="actualites"
      className="py-20 sm:py-24 lg:py-32 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Actualités & News
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#003366] to-[#00AEEF] mx-auto mb-6" />
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Restez informé de nos dernières actualités, événements et
            réalisations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {news.map((item, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[#00AEEF] text-white text-sm font-semibold rounded-full">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="text-sm text-gray-500 mb-2">{item.date}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#00AEEF] transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {item.excerpt}
                </p>
                <motion.a
                  href="#actualites"
                  whileHover={{ x: 5 }}
                  className="inline-flex items-center text-[#003366] font-semibold hover:text-[#00AEEF] transition-colors"
                >
                  Lire la suite
                  <svg
                    className="w-4 h-4 ml-2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </motion.a>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <motion.a
            href="#actualites"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-4 bg-gradient-to-r from-[#003366] to-[#00AEEF] text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Voir toutes les actualités
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default News;
