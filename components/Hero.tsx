import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-accent/20 rounded-full blur-[120px] -z-10 opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <div className="inline-flex items-center px-4 py-2 rounded-full border border-accent/30 bg-accent/5 backdrop-blur-sm mb-8 animate-fade-in-up">
          <span className="flex h-2 w-2 rounded-full bg-success mr-2 animate-pulse"></span>
          <span className="text-sm font-medium text-accent">Hungpt38 - Fullstack Developer</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-6">
          Chào, mình là <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-400">Hungpt38</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mb-10 font-light leading-relaxed">
          Một <span className="text-white font-medium">Fullstack Developer</span> đam mê code, cà phê và những dòng lệnh sạch đẹp.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#donate" className="px-8 py-4 rounded-full bg-accent text-primary font-bold text-lg hover:bg-white transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(56,189,248,0.5)]">
            Mời mình ly Cafe ☕
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;