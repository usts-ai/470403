import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Realizations: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');

  const categories = ['Tous', 'Événements', 'Infrastructure', 'Formation', 'Technologie'];

  const realizations = [
    {
      title: 'Championnat International de Natation',
      category: 'Événements',
      description:
        'Organisation complète d\'un événement majeur rassemblant 500+ athlètes de 30 pays différents.',
      image: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800&q=80',
      stats: { participants: '500+', pays: '30', satisfaction: '98%' },
    },
    {
      title: 'Complexe Sportif Moderne',
      category: 'Infrastructure',
      description:
        'Conception et réalisation d\'un complexe multi-sports de 5000m² avec équipements de pointe.',
      image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80',
      stats: { superficie: '5000m²', équipements: '15+', ouverture: '2024' },
    },
    {
      title: 'Programme de Formation Élite',
      category: 'Formation',
      description:
        'Développement d\'un programme de formation certifié pour entraîneurs de haut niveau.',
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80',
      stats: { formés: '200+', certification: '100%', satisfaction: '95%' },
    },
    {
      title: 'Plateforme Digitale Sportive',
      category: 'Technologie',
      description:
        'Création d\'une plateforme innovante pour la gestion et le suivi des performances sportives.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
      stats: { utilisateurs: '10K+', fonctionnalités: '50+', disponibilité: '99.9%' },
    },
    {
      title: 'Tournoi de Football Jeunesse',
      category: 'Événements',
      description:
        'Coordination d\'un tournoi régional réunissant 80 équipes et 1200 jeunes joueurs.',
      image: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&q=80',
      stats: { équipes: '80', joueurs: '1200', médias: '15' },
    },
    {
      title: 'Centre d\'Entraînement High-Tech',
      category: 'Infrastructure',
      description:
        'Installation d\'un centre d\'entraînement équipé de technologies de pointe pour l\'analyse de performance.',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80',
      stats: { technologies: '20+', athlètes: '150+', précision: '99%' },
    },
  ];

  const filteredRealizations =
    selectedCategory === 'Tous'
      ? realizations
      : realizations.filter((r) => r.category === selectedCategory);

  return (
    <section
      id="realisations"
      className="py-20 sm:py-24 lg:py-32 bg-white"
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
            Nos Réalisations
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#003366] to-[#00AEEF] mx-auto mb-6" />
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez les projets qui témoignent de notre expertise et de notre
            engagement
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-[#003366] to-[#00AEEF] text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {filteredRealizations.map((realization, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={realization.image}
                    alt={realization.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[#00AEEF] text-white text-sm font-semibold rounded-full">
                      {realization.category}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {realization.title}
                    </h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {realization.description}
                  </p>
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                    {Object.entries(realization.stats).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className="text-lg font-bold text-[#003366]">
                          {value}
                        </div>
                        <div className="text-xs text-gray-500 capitalize">
                          {key}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Realizations;
