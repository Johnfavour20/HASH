import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import CompetitiveEdge from './components/CompetitiveEdge';
import Vision from './components/Vision';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 font-sans antialiased transition-colors duration-300">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <CompetitiveEdge />
        <Pricing />
        <Vision />
      </main>
      <Footer />
    </div>
  );
};

export default App;
