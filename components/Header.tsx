import React, { useState, useEffect } from 'react';
import { IconShieldCheck } from './icons/IconShieldCheck';
import ThemeToggle from './ThemeToggle';
import { IconMenu } from './icons/IconMenu';
import { IconX } from './icons/IconX';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  
  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const targetId = event.currentTarget.getAttribute('href');
    if (!targetId) return;

    const element = document.querySelector(targetId);
    if (element) {
      // Dynamically get header height to account for responsiveness or style changes
      const headerHeight = document.querySelector('header')?.offsetHeight || 64; // Fallback to 64px (h-16)
      
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      // If mobile menu is open, close it after navigation
      if (isMenuOpen) {
        toggleMenu();
      }
    }
  };


  const NavLinkItems: React.FC<{ onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>) => void }> = ({ onLinkClick }) => (
    <>
      <a href="#checker" onClick={onLinkClick} className="transition-colors hover:text-gray-900 dark:hover:text-white">Checker</a>
      <a href="#how-it-works" onClick={onLinkClick} className="transition-colors hover:text-gray-900 dark:hover:text-white">How It Works</a>
      <a href="#pricing" onClick={onLinkClick} className="transition-colors hover:text-gray-900 dark:hover:text-white">Pricing</a>
      <a href="#vision" onClick={onLinkClick} className="transition-colors hover:text-gray-900 dark:hover:text-white">Our Vision</a>
    </>
  );
  
  return (
    <>
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 transition-colors">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="#" className="flex items-center">
              <IconShieldCheck className="h-8 w-8 text-blue-500" />
              <span className="ml-3 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">HASH</span>
            </a>
            <div className="flex items-center space-x-4 md:space-x-8">
              <nav className="hidden md:flex space-x-8 text-gray-600 dark:text-gray-300">
                <NavLinkItems onLinkClick={handleNavClick} />
              </nav>
              <ThemeToggle />
              <div className="md:hidden">
                <button
                  onClick={toggleMenu}
                  aria-label="Toggle menu"
                  className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {isMenuOpen ? <IconX className="h-6 w-6" /> : <IconMenu className="h-6 w-6" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 bg-white dark:bg-gray-900 md:hidden transition-opacity duration-300 ease-in-out ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full">
            <div className="flex flex-col items-center justify-center h-full">
                <nav className="flex flex-col items-center space-y-8 text-2xl font-semibold text-gray-900 dark:text-gray-100">
                    <NavLinkItems onLinkClick={handleNavClick} />
                </nav>
            </div>
        </div>
      </div>
    </>
  );
};

export default Header;