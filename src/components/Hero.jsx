import React, { useState } from 'react';
import { ChevronRight, ShieldCheck, Zap, Globe } from 'lucide-react';

const Hero = () => {
  const [email, setEmail] = useState('');

  const handleInitialSubmit = (e) => {
    e.preventDefault();
    const formSection = document.getElementById('join-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
      // Delay to allow scroll, then focus the main form email input
      setTimeout(() => {
        const emailInput = document.getElementsByName('email')[1]; 
        if (emailInput) emailInput.focus();
      }, 800);
    }
  };

  return (
    <section className="relative pt-12 pb-24 lg:pt-24 lg:pb-32 overflow-hidden bg-white">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-10">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-secondary rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-8 md:px-12 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Content & Fast-Track Form */}
        <div className="text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-50 border border-gray-200 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
            </span>
            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest italic">
              Innovative & Collaborative
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black text-tertiary leading-[0.9] mb-8">
            EAT. PAY. <br />
            <span className="text-primary italic">GET PAID.</span>
          </h1>
          
          <div className="space-y-4 mb-10">
            <h2 className="text-xl font-bold text-tertiary uppercase tracking-tight">
              Visa-Led Merchant Rewards Infrastructure for Africa 
            </h2>
            <p className="text-xl text-gray-500 max-w-lg font-medium leading-relaxed">
              Turning everyday card payments into loyalty and growth for merchants. 
              Visa-powered rewards that drive repeat spend for restaurants and lifestyle merchants.
            </p>
          </div>

          <form onSubmit={handleInitialSubmit} className="flex flex-col sm:flex-row gap-3 p-2 bg-white rounded-2xl border border-gray-100 max-w-xl shadow-2xl mb-8">
            <input 
              type="email" 
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-6 py-4 bg-transparent outline-none text-tertiary font-bold placeholder:text-gray-400"
            />
            <button className="bg-primary hover:bg-green-600 text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all group">
              Join Waitlist
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
          
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.15em]">
              <ShieldCheck size={16} className="text-primary" />
              Visa-Native Layer
            </div>
            <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.15em]">
              <Zap size={16} className="text-secondary" />
              No Hardware Dependency
            </div>
            <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.15em]">
              <Globe size={16} className="text-tertiary" />
              Nairobi, Kenya 
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Card Visual */}
        <div className="relative perspective-1000">
          <div className="relative z-10 w-full aspect-square bg-gradient-to-br from-gray-50 to-white rounded-[4rem] flex items-center justify-center border border-gray-100 shadow-inner">
            
            <div className="relative group cursor-pointer">
              {/* Card Shadow/Glow */}
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-2xl group-hover:bg-secondary/20 transition-colors duration-700"></div>
              
              <div className="relative bg-tertiary w-80 h-48 rounded-2xl shadow-2xl p-6 text-white flex flex-col justify-between transform rotate-[-6deg] group-hover:rotate-0 group-hover:scale-105 transition-all duration-500 border border-white/10 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-transparent via-white/5 to-transparent"></div>
                
                <div className="flex justify-between items-start">
                  <div className="w-12 h-9 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-md shadow-inner flex items-center justify-center">
                    <div className="w-8 h-6 border border-black/10 rounded-sm"></div>
                  </div>
                  <span className="font-black italic text-xl tracking-tighter opacity-80 uppercase">Mealmint</span>
                </div>

                <div className="text-xl tracking-[0.25em] font-mono opacity-90">
                  **** **** **** 4242
                </div>

                <div className="flex justify-between items-end">
                  <div className="flex flex-col">
                    <span className="text-[8px] uppercase tracking-widest opacity-50 mb-1">Visa Rewards Layer</span>
                    <span className="text-xs font-bold tracking-widest uppercase italic">Innovative & Collaborative</span>
                  </div>
                  <div className="flex -space-x-3">
                    <div className="w-10 h-10 rounded-full bg-primary/90 backdrop-blur-sm border border-white/20"></div>
                    <div className="w-10 h-10 rounded-full bg-secondary/90 backdrop-blur-sm border border-white/20"></div>
                  </div>
                </div>
              </div>

              {/* Floating Reward Notification */}
              <div className="absolute -top-10 -right-4 bg-white p-4 rounded-2xl shadow-2xl border border-gray-50 animate-bounce flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <Zap size={20} fill="currentColor" />
                </div>
                <div>
                  <p className="text-[10px] text-gray-400 font-bold uppercase leading-none mb-1">Automated Cashback [cite: 60]</p>
                  <p className="text-xl font-black text-tertiary leading-none">+$12.50</p>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-4 bg-tertiary text-white px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-[0.2em] shadow-xl">
                Linked & Active
              </div>
            </div>
          </div>
          
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-gray-100 rounded-full -z-10"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-gray-50 rounded-full -z-20"></div>
        </div>

      </div>
    </section>
  );
};

export default Hero;