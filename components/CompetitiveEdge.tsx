import React from 'react';

const EdgeCard: React.FC<{ title: string; description: string; children: React.ReactNode }> = ({ title, description, children }) => (
  <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 transition-colors">
    <div className="flex items-center mb-4">
      <div className="bg-blue-600/10 dark:bg-blue-600/20 p-2 rounded-md mr-4">{children}</div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h3>
    </div>
    <p className="text-gray-600 dark:text-gray-400">{description}</p>
  </div>
);

const CompetitiveEdge: React.FC = () => {
  return (
    <section id="edge" className="py-20 bg-white dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">The HASH Advantage</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">We're not just another tool. We're a unified trust layer for modern commerce.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <EdgeCard title="Unified Search" description="Unlike slow, siloed bank APIs, HASH provides a single, instant 'Google-style' search for fraud.">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          </EdgeCard>
          <EdgeCard title="Anti-Fraud" description="While receipt generators enable fraud, our AI instantly detects tampering and forgery.">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>
          </EdgeCard>
          <EdgeCard title="Transaction-Focused" description="KYC players verify people. HASH verifies the transaction itself by checking actual txIDs and wallet histories.">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h5M7 9l4-4 4 4M4 14h5v5m-2-2l-4 4-4-4" /></svg>
          </EdgeCard>
          <EdgeCard title="User-Friendly" description="Blockchain explorers are for experts. HASH simplifies raw data into one clear verdict, accessible to everyone.">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </EdgeCard>
        </div>
      </div>
    </section>
  );
};

export default CompetitiveEdge;