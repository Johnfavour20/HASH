
import React from 'react';
import { IconShieldCheck } from './icons/IconShieldCheck';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 border-t border-gray-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <IconShieldCheck className="h-8 w-8 text-blue-500" />
            <span className="ml-3 text-xl font-bold text-white">HASH</span>
          </div>
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} HASH. All rights reserved. Building a new layer of trust.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;