import React from 'react';
import { ArrowRight, Zap, Target, BarChart3, Fingerprint, ShieldCheck, Heart, Sparkles } from 'lucide-react';

const NarrativeStory = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* THE DINER'S STORY: FROM 'GIVING' TO 'GETTING' */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="relative">
            <div className="rounded-[3rem] overflow-hidden shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800" 
                alt="Friends dining in Nairobi" 
                className="w-full h-[550px] object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-6 bg-primary text-white p-8 rounded-3xl shadow-xl max-w-xs hidden md:block">
              <Heart className="mb-4 fill-white" size={32} />
              <p className="text-lg font-black leading-tight uppercase">
                Stop being just another transaction. Start being a VIP.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-xs font-black text-primary uppercase tracking-[0.3em]">For the Foodies & Seekers</h2>
            <h3 className="text-5xl font-black text-tertiary leading-[0.9] uppercase tracking-tighter">
              Your loyalty <br/> shouldn't feel like <br/> <span className="text-secondary italic">Work.</span>
            </h3>
            <div className="space-y-6 text-gray-500 font-medium text-lg leading-relaxed">
              <p>
                In Nairobi, we spend our lives at our favorite spots—the morning cafe in Westlands, the Friday lunch in Kilimani, the weekend dinner in Karen. But currently, the rewards for that loyalty are <strong>fragmented and inconvenient</strong>[cite: 15, 20].
              </p>
              <p>
                You’re tired of carrying a wallet full of half-stamped paper cards you always forget, or downloading ten different apps that just track your data without giving back[cite: 14, 19]. <strong>Card usage currently has no immediate benefit</strong>—until now[cite: 21].
              </p>
              <p className="text-tertiary font-bold">
                With Mealmint, your Visa card becomes your ticket to automatic cashback. No scanning, no asking, just living.
              </p>
            </div>
          </div>
        </div>

        {/* THE MERCHANT'S STORY: FROM 'GHOSTS' TO 'GROWTH' */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1 space-y-8">
            <h2 className="text-xs font-black text-primary uppercase tracking-[0.3em]">For the Visionary Business Owner</h2>
            <h3 className="text-5xl font-black text-tertiary leading-[0.9] uppercase tracking-tighter">
              Stop letting <br/> customers become <br/> <span className="text-primary italic">Ghosts.</span>
            </h3>
            <div className="space-y-6 text-gray-500 font-medium text-lg leading-relaxed">
              <p>
                As a merchant, your biggest expense isn't ingredients—it's <strong>customer acquisition</strong>[cite: 12]. You watch hundreds of people walk through your doors, pay, and leave. You don't know their names, their favorite dishes, or if they’ll ever come back. <strong>You are losing repeat business</strong> every single day.
              </p>
              <p>
                Traditional discounts hurt your margins and give you zero data in return[cite: 17]. You’re operating in the dark, unable to <strong>measure the ROI</strong> of your marketing efforts[cite: 16].
              </p>
              <p className="text-tertiary font-bold">
                Mealmint turns those "ghost" customers into a loyal community. We sit cleanly on top of your existing Visa payment rails to drive repeat spend automatically[cite: 5, 51].
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-4">
               <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <Sparkles className="text-primary shrink-0" size={20} />
                  <p className="text-xs font-bold text-tertiary uppercase">No Staff Training Needed</p>
               </div>
               <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <BarChart3 className="text-primary shrink-0" size={20} />
                  <p className="text-xs font-bold text-tertiary uppercase">Real-Time ROI Tracking</p>
               </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 relative">
            <div className="rounded-[3rem] overflow-hidden shadow-2xl -rotate-1 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800" 
                alt="A smiling Nairobi restaurant owner" 
                className="w-full h-[550px] object-cover"
              />
            </div>
            {/* The "Result" Badge */}
            <div className="absolute top-10 -left-10 bg-white p-6 rounded-3xl shadow-2xl border border-gray-100">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white">
                    <Target size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">The Mission</p>
                    <p className="text-lg font-black text-tertiary uppercase">Drive Repeat Spend</p>
                  </div>
               </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default NarrativeStory;