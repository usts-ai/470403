import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Realizations from '../components/Realizations';
import News from '../components/News';
import Footer from '../components/Footer';

const Homepage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Services />
        <Realizations />
        <News />
      </main>
      <Footer />
    </div>
  );
};

export default Homepage;
