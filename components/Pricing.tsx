import React from 'react';
import { IconCheckCircle } from './icons/IconCheckCircle';

const PricingCard: React.FC<{ plan: string; price: string; description: string; features: string[]; isFeatured?: boolean }> = ({ plan, price, description, features, isFeatured }) => (
  <div className={`rounded-lg p-8 border transition-all duration-300 ${isFeatured ? 'bg-white dark:bg-gray-800 border-blue-500 transform lg:scale-105 shadow-2xl' : 'bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700'}`}>
    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{plan}</h3>
    <p className="text-gray-600 dark:text-gray-400 mt-2">{description}</p>
    <div className="mt-6">
      <span className="text-4xl font-extrabold text-gray-900 dark:text-white">{price}</span>
      {price !== "₦0" && <span className="text-gray-500 dark:text-gray-400">/quarter</span>}
    </div>
    <ul className="mt-8 space-y-4">
      {features.map((feature, index) => (
        <li key={index} className="flex items-center">
          <IconCheckCircle className="h-6 w-6 text-green-500" />
          <span className="ml-3 text-gray-700 dark:text-gray-300">{feature}</span>
        </li>
      ))}
    </ul>
    <button className={`w-full mt-8 py-3 px-6 font-bold rounded-lg transition-colors ${isFeatured ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white'}`}>
      {isFeatured ? 'Go Premium' : 'Get Started'}
    </button>
  </div>
);

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-20 bg-gray-100 dark:bg-gray-900/50 transition-colors">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">Simple, Transparent Pricing</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">Choose the plan that's right for your business. Start for free.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <PricingCard
            plan="Freemium"
            price="₦0"
            description="Perfect for casual users and small-scale vendors."
            features={[
              '5 checks per day',
              'Receipt & Wallet verification',
              'Standard support'
            ]}
          />
          <PricingCard
            plan="Premium"
            price="₦3,900"
            description="For power users, POS agents, and serious traders."
            features={[
              'Unlimited checks',
              'Receipt & Wallet verification',
              'Priority support',
              'Fraud history access'
            ]}
            isFeatured={true}
          />
        </div>
        <div className="text-center mt-12 text-gray-600 dark:text-gray-400">
          <p>We also support our free tier with contextual ads from verified partners.</p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;