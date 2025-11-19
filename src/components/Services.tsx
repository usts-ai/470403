import React from 'react';
import { motion } from 'framer-motion';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Conseil & Stratégie',
      description:
        'Accompagnement personnalisé pour définir et mettre en œuvre votre stratégie sportive avec une vision à long terme.',
      icon: '🎯',
      image:
        'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    },
    {
      title: 'Gestion de Projets',
      description:
        'Pilotage complet de vos projets sportifs, de la conception à la réalisation, avec un suivi rigoureux et professionnel.',
      icon: '📊',
      image:
        'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
    },
    {
      title: 'Formation & Développement',
      description:
        'Programmes de formation sur mesure pour développer les compétences de vos équipes et optimiser leurs performances.',
      icon: '🚀',
      image:
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
    },
    {
      title: 'Événements Sportifs',
      description:
        'Organisation et coordination d\'événements sportifs majeurs avec une attention particulière aux détails et à l\'expérience.',
      icon: '🏆',
      image:
        'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800&q=80',
    },
    {
      title: 'Communication & Média',
      description:
        'Stratégie de communication digitale et traditionnelle pour valoriser votre image et vos réalisations sportives.',
      icon: '📱',
      image:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    },
    {
      title: 'Innovation Technologique',
      description:
        'Intégration de solutions technologiques innovantes pour améliorer les performances et l\'expérience utilisateur.',
      icon: '💡',
      image:
        'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80',
    },
  ];

  return (
    <section
      id="prestations"
      className="py-20 sm:py-24 lg:py-32 bg-gradient-to-b from-gray-50 to-white"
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
            Nos Prestations
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#003366] to-[#00AEEF] mx-auto mb-6" />
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Des solutions complètes et sur mesure pour répondre à tous vos
            besoins dans le domaine du sport
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#003366]/80 to-transparent" />
                <div className="absolute top-4 right-4 text-4xl">
                  {service.icon}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#003366] to-[#00AEEF] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
