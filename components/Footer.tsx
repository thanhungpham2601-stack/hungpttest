import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary py-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Hungpt38. All rights reserved. 
          <br className="sm:hidden" />
          <span className="hidden sm:inline"> • </span> 
          Built with React & Gemini AI.
        </p>
      </div>
    </footer>
  );
};

export default Footer;