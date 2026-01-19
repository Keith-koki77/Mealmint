import React from 'react';
import { CreditCard, Utensils, Zap, TrendingUp, Target, ShieldCheck } from 'lucide-react';

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-tertiary">
      <div className="max-w-7xl mx-auto px-8 md:px-12">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            HOW IT <span className="text-primary italic">WORKS</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Mealmint bridges the gap between your favorite local spots and your bank account. 
            Pick your path to see how the magic happens.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* DINERS COLUMN */}
          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl border-t-8 border-primary relative overflow-hidden">
             {/* Background Decoration */}
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16"></div>
             
             <div className="flex items-center gap-4 mb-10">
                <div className="bg-primary p-3 rounded-2xl text-white">
                    <Utensils size={28} />
                </div>
                <h3 className="text-3xl font-black text-tertiary">For Diners</h3>
             </div>

             <div className="space-y-12">
                <Step 
                  number="01" 
                  title="Link Your Card" 
                  desc="Connect your existing Visa or Mastercard. We don't issue new cards—we just make your current one smarter." 
                  icon={<CreditCard className="text-primary" />}
                />
                <Step 
                  number="02" 
                  title="Dine Normally" 
                  desc="Visit participating Mealmint spots. No QR codes to scan, no apps to open. Just pay at the terminal like you always do." 
                  icon={<Zap className="text-primary" />}
                />
                <Step 
                  number="03" 
                  title="Automatic Cashback" 
                  desc="The Visa network detects the transaction and triggers your reward instantly. Real cash, back in your account." 
                  icon={<ShieldCheck className="text-primary" />}
                />
             </div>
          </div>

          {/* RESTAURANTS COLUMN */}
          <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl border-t-8 border-secondary relative overflow-hidden">
             {/* Background Decoration */}
             <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full -mr-16 -mt-16"></div>

             <div className="flex items-center gap-4 mb-10">
                <div className="bg-secondary p-3 rounded-2xl text-white">
                    <Target size={28} />
                </div>
                <h3 className="text-3xl font-black text-tertiary">For Restaurants</h3>
             </div>

             <div className="space-y-12">
                <Step 
                  number="01" 
                  title="Set Your Rules" 
                  desc="Choose which days or hours you want to drive traffic (like Tuesday lunch). Set a cashback percentage that works for you." 
                  icon={<TrendingUp className="text-secondary" />}
                />
                <Step 
                  number="02" 
                  title="Zero Staff Training" 
                  desc="Everything happens on the payment network level. Your staff doesn't need to learn a new POS system or scan anything." 
                  icon={<Zap className="text-secondary" />}
                />
                <Step 
                  number="03" 
                  title="Pay for Performance" 
                  desc="Forget expensive ads with no ROI. You only pay Mealmint when we actually bring a paying customer to your door." 
                  icon={<ShieldCheck className="text-secondary" />}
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
  <div className="flex gap-6 items-start">
    <div className="flex flex-col items-center">
        <span className="text-sm font-black text-gray-300 mb-2">{number}</span>
        <div className="h-full w-[2px] bg-gray-100 rounded-full"></div>
    </div>
    <div>
        <div className="flex items-center gap-2 mb-2">
            {icon}
            <h4 className="text-xl font-bold text-tertiary uppercase tracking-tight">{title}</h4>
        </div>
        <p className="text-gray-500 leading-relaxed">{desc}</p>
    </div>
  </div>
);

export default HowItWorks;