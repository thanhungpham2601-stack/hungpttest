import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Donate from './components/Donate';
import ChatBot from './components/ChatBot';
import Footer from './components/Footer';
import { DonationItem } from './types';

const App: React.FC = () => {
  // State to manage the interaction between Donate section and ChatBot
  const [activeDonation, setActiveDonation] = useState<DonationItem | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleDonate = (item: DonationItem) => {
    // 1. Trigger Confetti (Simulated)
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);

    // 2. Trigger AI Chat Response
    setActiveDonation(item);
  };

  const handleDonationHandled = () => {
    setActiveDonation(null);
  };

  return (
    <div className="min-h-screen bg-primary text-white font-sans selection:bg-accent selection:text-white">
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-[100] flex items-center justify-center">
             {/* Simple CSS simulation of confetti impact - in real app use a library */}
             <div className="text-6xl animate-bounce">🎉</div>
             <div className="absolute top-1/4 left-1/4 text-4xl animate-pulse">❤️</div>
             <div className="absolute top-1/4 right-1/4 text-4xl animate-pulse delay-75">☕</div>
             <div className="absolute bottom-1/4 left-1/3 text-4xl animate-pulse delay-150">🔥</div>
        </div>
      )}
      
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Donate onDonate={handleDonate} />
      </main>

      <Footer />
      
      <ChatBot 
        donationTrigger={activeDonation} 
        onDonationHandled={handleDonationHandled} 
      />
    </div>
  );
};

export default App;