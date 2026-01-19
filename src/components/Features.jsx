import React from 'react';
import { Smartphone, Zap, BarChart3, ShieldCheck } from 'lucide-react';

const Features = () => {
  const features = [
    {
      title: "Zero-App Experience",
      desc: "Stop cluttering your phone. Mealmint lives in your existing banking infrastructure. No downloads, no updates, no friction.",
      icon: <Smartphone className="text-secondary" size={32} />,
      color: "border-secondary/20 bg-secondary/5"
    },
    {
      title: "Real-Time Rewards",
      desc: "Get notified the second you pay. Our deep integration with the Visa network ensures your cashback is triggered instantly.",
      icon: <Zap className="text-primary" size={32} />,
      color: "border-primary/20 bg-primary/5"
    },
    {
      title: "Quiet Hour Mastery",
      desc: "Restaurants: Fill empty tables on a Tuesday afternoon by offering dynamic rewards that only activate when you need the traffic.",
      icon: <BarChart3 className="text-tertiary" size={32} />,
      color: "border-tertiary/20 bg-tertiary/5"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8 md:px-12">
        
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-tertiary mb-4">
            NOT JUST ANOTHER <br />
            <span className="text-primary">LOYALTY PROGRAM.</span>
          </h2>
          <div className="h-1.5 w-24 bg-secondary rounded-full"></div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div 
              key={i} 
              className={`p-10 rounded-[2rem] border-2 ${f.color} transition-all hover:shadow-xl hover:-translate-y-2 group`}
            >
              <div className="mb-6 p-4 bg-white rounded-2xl w-fit shadow-sm group-hover:shadow-md transition-shadow">
                {f.icon}
              </div>
              <h3 className="text-2xl font-bold text-tertiary mb-4">{f.title}</h3>
              <p className="text-gray-500 leading-relaxed font-medium">
                {f.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Tech Trust Banner */}
        <div className="mt-20 p-8 rounded-3xl bg-gray-50 border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="text-4xl">🛡️</div>
            <div>
                <h4 className="text-lg font-bold text-tertiary uppercase">Bank-Grade Security</h4>
                <p className="text-sm text-gray-400">Your data is tokenized and protected by Visa's global security standards.</p>
            </div>
          </div>
          <div className="flex gap-8 opacity-40 grayscale">
            {/* You can add Visa/Bank logos here if you have them */}
            <span className="font-black text-xl italic text-tertiary">VISA</span>
            <span className="font-black text-xl italic text-tertiary">PCI DSS</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Features;