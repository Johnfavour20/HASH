import React from 'react';

const Step: React.FC<{ icon: string; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="text-center">
    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-600/10 dark:bg-blue-600/20 mx-auto mb-4 border-2 border-blue-500">
      <span className="text-3xl">{icon}</span>
    </div>
    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
    <p className="text-gray-600 dark:text-gray-400">{description}</p>
  </div>
);

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-20 bg-gray-100 dark:bg-gray-900/50 transition-colors">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">How It Works</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">A simple, three-step process to secure your transactions.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          <Step 
            icon="📤" 
            title="1. Upload or Paste" 
            description="Forward a receipt screenshot or paste a crypto wallet ID/txID into the checker." 
          />
          <Step 
            icon="🔬" 
            title="2. AI Analysis" 
            description="Our AI scans for tampering and checks the transaction against blockchain data in real-time." 
          />
          <Step 
            icon="✅" 
            title="3. Instant Verdict" 
            description="Receive an immediate result: Valid, Pending, or Fake, so you can transact with confidence." 
          />
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;