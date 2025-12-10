import React, { useState } from 'react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-primary/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <span className="text-2xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500 cursor-pointer">
              Hungpt38<span className="text-white"></span>
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <a href="#home" className="hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">Trang chủ</a>
              <a href="#about" className="hover:text-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">Giới thiệu</a>
              <a href="#donate" className="bg-accent/10 text-accent hover:bg-accent hover:text-white px-4 py-2 rounded-full text-sm font-bold transition-all border border-accent/20">
                Donate / Nuôi Dev
              </a>
            </div>
          </div>
          
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-secondary border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#home" className="block px-3 py-2 rounded-md text-base font-medium hover:text-accent">Trang chủ</a>
            <a href="#about" className="block px-3 py-2 rounded-md text-base font-medium hover:text-accent">Giới thiệu</a>
            <a href="#donate" className="block px-3 py-2 rounded-md text-base font-medium text-accent font-bold">Donate</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;