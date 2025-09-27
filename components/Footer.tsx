
import React from 'react';
import { Icon } from './Icon';

const SocialLink: React.FC<{ href: string; icon: string; label: string }> = ({ href, icon, label }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-gray-400 hover:text-blue-400 transition-colors flex items-center space-x-2"
    aria-label={label}
  >
    <Icon name={icon} className="w-5 h-5" />
    <span className="hidden md:inline">{label}</span>
  </a>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-200 dark:bg-gray-800 border-t border-gray-300 dark:border-gray-700 mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="md:col-span-1 flex flex-col items-center md:items-start">
            <img 
              src="https://ph.smthelp.com/images/2024/06/26/Southern-Machinery-logo-300x83.png" 
              alt="Southern Machinery Logo" 
              className="h-10 w-auto mb-4"
            />
            <p className="font-orbitron text-lg font-bold text-gray-800 dark:text-gray-200">Southern Machinery</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Shaping the Future of Electronics Manufacturing.</p>
          </div>
          
          <div className="md:col-span-2 text-sm text-gray-500 dark:text-gray-400 space-y-4">
            <p>Experience the Southern Machinery difference - your trusted partner in delivering excellence and efficiency to your PCB assembly line. Join our global network of satisfied customers who have elevated their production capabilities with our cutting-edge solutions.</p>
            <p>
              Browse our machine catalog at <a href="http://file.autoinsertion.com" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">file.autoinsertion.com</a> and find machine photos at <a href="https://ph.smthelp.com" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">ph.smthelp.com</a>.
            </p>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-300 dark:border-gray-700 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-gray-500 dark:text-gray-400">Connect with us:</p>
          <div className="flex items-center space-x-4 flex-wrap justify-center">
            <SocialLink href="https://www.linkedin.com/company/smtmachine" icon="linkedin" label="LinkedIn Company" />
            <SocialLink href="https://cn.linkedin.com/in/smtsupplier" icon="linkedin" label="LinkedIn Profile" />
            <SocialLink href="https://twitter.com/smtspecialist" icon="twitter" label="Twitter" />
            <SocialLink href="https://www.facebook.com/autoinsertion" icon="facebook" label="Facebook" />
            <SocialLink href="https://www.youtube.com/c/Smthelping" icon="youtube" label="YouTube" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
