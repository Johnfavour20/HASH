import React from 'react';
import Checker from './Checker';

const Hero: React.FC = () => {
  return (
    <section id="checker" className="py-20 md:py-32 bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight mb-4">
          Instantly Verify Transactions.
        </h1>
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-12">
          The Google for fraud detection. Upload a receipt or enter a wallet ID to shield your assets from scams.
        </p>
        <Checker />
      </div>
    </section>
  );
};

export default Hero;