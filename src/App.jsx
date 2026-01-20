import { useEffect, useState } from 'react';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import JoinWaitlist from './components/JoinWaitlistForm';
import Footer from './components/Footer';
import JoinWaitlistForm from './components/JoinWaitlistForm';
import NarrativeStory from './components/NarrativeStory';

function App() {
  useEffect(() => {
    document.title = "Mealmint | Rewards at the Speed of Life";
  }, []);

return (
  <div className="antialiased">
    <nav className="sticky top-0 z-50 flex items-center justify-between px-8 md:px-12 py-5 bg-white/80 backdrop-blur-md border-b border-gray-100">
      {/* Brand */}
      <div className="flex flex-col leading-none">
        <span className="text-[1.7rem] font-extrabold text-primary tracking-tight">
          MEALMINT
        </span>
        <span className="mt-1 h-[3px] w-10 rounded-full bg-primary"></span>
      </div>

      {/* Status Badge */}
      <div className="hidden md:flex items-center gap-3 px-4 py-2 rounded-full bg-gray-50 border border-gray-200">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary"></span>
        </span>

        <span className="text-[0.7rem] font-semibold text-gray-600 uppercase tracking-widest">
          Coming Soon on iOS & Android
        </span>
      </div>
    </nav>

    <main>
      <Hero />
      <HowItWorks />
      <Features />
      <NarrativeStory />
      <div id='join-form'>
        <JoinWaitlistForm />
      </div>
      <Footer />
    </main>

    <footer className="py-10 bg-q-dark text-white text-center">
      <p>© 2026 Mealmint. All rights reserved.</p>
    </footer>
  </div>
);
}

export default App;