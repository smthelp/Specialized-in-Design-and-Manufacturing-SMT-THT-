
import React from 'react';
import { AppTheme } from '../types';
import ThemeToggle from './ThemeToggle';

interface HeaderProps {
  theme: AppTheme;
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
  return (
    <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-4">
            <img 
              src="https://ph.smthelp.com/images/2024/06/26/Southern-Machinery-logo-300x83.png" 
              alt="Southern Machinery Logo" 
              className="h-10 w-auto"
            />
            <span className="hidden sm:block text-sm font-medium text-gray-600 dark:text-gray-400 border-l border-gray-300 dark:border-gray-600 pl-4">
              Your Trusted Partner for SMT & THT Solutions
            </span>
          </div>
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>
      </div>
    </header>
  );
};

export default Header;
