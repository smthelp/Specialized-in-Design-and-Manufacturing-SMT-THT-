
import React from 'react';
import { AppTheme } from '../types';
import { Icon } from './Icon';

interface ThemeToggleProps {
  theme: AppTheme;
  toggleTheme: () => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, toggleTheme }) => {
  return (
    <button
      onClick={toggleTheme}
      className="relative inline-flex items-center justify-center w-12 h-6 rounded-full bg-blue-500 dark:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900"
      aria-label="Toggle theme"
    >
      <span className="sr-only">Toggle theme</span>
      <span
        className={`${
          theme === 'light' ? 'translate-x-3' : '-translate-x-3'
        } absolute inset-0 h-full w-full flex items-center justify-center transition-transform duration-300 ease-in-out`}
      >
        <Icon name="sun" className={`w-4 h-4 text-yellow-300 ${theme === 'light' ? 'opacity-100' : 'opacity-0'}`} />
        <Icon name="moon" className={`w-4 h-4 text-gray-200 ${theme === 'dark' ? 'opacity-100' : 'opacity-0'}`} />
      </span>
      <span
        className={`${
          theme === 'light' ? 'translate-x-3' : '-translate-x-3'
        } inline-block w-5 h-5 transform bg-white rounded-full shadow-lg transition-transform duration-300 ease-in-out`}
      />
    </button>
  );
};

export default ThemeToggle;
