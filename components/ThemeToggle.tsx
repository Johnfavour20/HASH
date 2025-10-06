import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { IconSun } from './icons/IconSun';
import { IconMoon } from './icons/IconMoon';

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? (
        <IconMoon className="h-6 w-6" />
      ) : (
        <IconSun className="h-6 w-6" />
      )}
    </button>
  );
};

export default ThemeToggle;