import React from 'react';
import { CreditCard, Store, Zap, BarChart3, Gift, UserPlus, ShieldCheck } from 'lucide-react';

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-tertiary">
      <div className="max-w-7xl mx-auto px-8 md:px-12">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-1 rounded-full bg-white/5 border border-white/10 mb-4">
             <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">The Loyalty Layer for Card Payments</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            HOW IT <span className="text-primary italic">WORKS</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-medium">
            Mealmint sits cleanly on top of existing payment rails. We bridge the gap 
            between everyday card spend and merchant growth.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* DINERS COLUMN */}
          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl border-t-8 border-primary relative overflow-hidden group">
             {/* Background Decoration */}
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
             
             <div className="flex items-center gap-4 mb-10">
                <div className="bg-primary p-3 rounded-2xl text-white shadow-lg shadow-primary/20">
                    <Gift size={28} />
                </div>
                <div>
                  <h3 className="text-3xl font-black text-tertiary uppercase tracking-tight">For Diners</h3>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Earn While You Spend</p>
                </div>
             </div>

             <div className="space-y-12">
                <Step 
                  number="01" 
                  title="Sign Up & Link" 
                  desc="Join the Mealmint platform and securely link your Visa card. We don't issue new cards—we make your current one earn for you." 
                  icon={<UserPlus className="text-primary" />}
                />
                <Step 
                  number="02" 
                  title="Pay Normally" 
                  desc="Discover nearby offers and pay with your card as usual. No QR codes, no apps to open, and no staff training required." 
                  icon={<CreditCard className="text-primary" />}
                />
                <Step 
                  number="03" 
                  title="Get Paid" 
                  desc="The Visa network detects the transaction and triggers your reward. Cashback is applied automatically to your account." 
                  icon={<Zap className="text-primary" />}
                />
             </div>
          </div>

          {/* RESTAURANTS COLUMN */}
          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl border-t-8 border-secondary relative overflow-hidden group">
             {/* Background Decoration */}
             <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>

             <div className="flex items-center gap-4 mb-10">
                <div className="bg-secondary p-3 rounded-2xl text-white shadow-lg shadow-secondary/20">
                    <Store size={28} />
                </div>
                <div>
                  <h3 className="text-3xl font-black text-tertiary uppercase tracking-tight">For Merchants</h3>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Drive Repeat Business</p>
                </div>
             </div>

             <div className="space-y-12">
                <Step 
                  number="01" 
                  title="Register PDQ" 
                  desc="Onboard your business and register your existing PDQ machines. No new hardware or POS integration dependency." 
                  icon={<ShieldCheck className="text-secondary" />}
                />
                <Step 
                  number="02" 
                  title="Create Offers" 
                  desc="Design custom cashback and reward programs that drive transaction frequency and strengthen customer relationships." 
                  icon={<Zap className="text-secondary" />}
                />
                <Step 
                  number="03" 
                  title="Track ROI" 
                  desc="Access performance analytics to measure real return on investment and see exactly how Mealmint grows your bottom line." 
                  icon={<BarChart3 className="text-secondary" />}
                />
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

// Reusable Step Component
const Step = ({ number, title, desc, icon }) => (
  <div className="flex gap-6 items-start group/step">
    <div className="flex flex-col items-center">
        <span className="text-sm font-black text-gray-200 group-hover/step:text-primary transition-colors mb-2">{number}</span>
        <div className="h-16 w-[2px] bg-gray-50 rounded-full group-hover/step:bg-gray-100"></div>
    </div>
    <div>
        <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 bg-gray-50 rounded-lg group-hover/step:scale-110 transition-transform">
              {icon}
            </div>
            <h4 className="text-xl font-bold text-tertiary uppercase tracking-tight">{title}</h4>
        </div>
        <p className="text-gray-500 text-sm leading-relaxed max-w-sm">{desc}</p>
    </div>
  </div>
);

export default HowItWorks;