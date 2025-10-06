import React from 'react';

const Vision: React.FC = () => {
  return (
    <section id="vision" className="py-20 bg-white dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">Our Vision & Roadmap</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">From early traction to a national trust layer, here's where we're headed.</p>
        </div>
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 border border-gray-200 dark:border-gray-700 max-w-4xl mx-auto transition-colors">
          <h3 className="text-2xl font-bold text-blue-500 dark:text-blue-400 mb-4">Traction (Early Signals)</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300 mb-8">
            <li>50+ POS agents engaged in our pilot WhatsApp group.</li>
            <li>Over 100 fake receipts collected for AI model training.</li>
            <li>Early interest from crypto P2P groups and vendor associations.</li>
          </ul>

          <h3 className="text-2xl font-bold text-blue-500 dark:text-blue-400 mb-4">The Ask: $10,000</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">To accelerate our growth and solidify our infrastructure, we are seeking $10,000 allocated as follows:</p>
          
          <div className="space-y-4">
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-6 transition-colors">
              <div className="bg-blue-600 h-6 rounded-full flex items-center justify-center text-xs font-medium text-white" style={{ width: '50%' }}>
                50% Marketing
              </div>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-6 transition-colors">
              <div className="bg-blue-500 h-6 rounded-full flex items-center justify-center text-xs font-medium text-white" style={{ width: '30%' }}>
                30% Infrastructure
              </div>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-6 transition-colors">
              <div className="bg-purple-500 h-6 rounded-full flex items-center justify-center text-xs font-medium text-white" style={{ width: '20%' }}>
                20% Operations
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vision;