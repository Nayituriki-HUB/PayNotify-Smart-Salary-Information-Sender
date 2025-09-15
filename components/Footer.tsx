
import React from 'react';
import { BriefcaseIcon } from './icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-100 border-t border-slate-200">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <BriefcaseIcon className="h-7 w-7 text-blue-600" />
            <span className="text-xl font-bold text-slate-900">PayNotify</span>
          </div>
          <div className="flex space-x-6 text-slate-600">
            <a href="#" className="hover:text-blue-600">About</a>
            <a href="#" className="hover:text-blue-600">Contact</a>
            <a href="#" className="hover:text-blue-600">Privacy Policy</a>
            <a href="#" className="hover:text-blue-600">Terms of Service</a>
          </div>
        </div>
        <div className="mt-8 text-center text-slate-500 border-t border-slate-200 pt-6">
          <p>&copy; {new Date().getFullYear()} PayNotify. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
