import React from 'react';
import { CreditCard, Zap, BarChart3, ShieldCheck, Cpu, LayoutGrid } from 'lucide-react';

const Features = () => {
  const features = [
    {
      title: "Visa-Native Infrastructure",
      desc: "Unlike fragmented programs, Mealmint is not POS-locked. We sit cleanly on top of existing payment rails, enabling rewards anywhere your card is swiped.",
      icon: <LayoutGrid className="text-primary" size={32} />,
      color: "border-primary/20 bg-primary/5"
    },
    {
      title: "Zero Hardware Dependency",
      desc: "Use your existing PDQ machines. No new hardware, no software updates, and absolutely zero staff training required to start rewarding customers.",
      icon: <Cpu className="text-secondary" size={32} />,
      color: "border-secondary/20 bg-secondary/5"
    },
    {
      title: "Data-Driven Performance",
      desc: "Stop guessing your ROI. Our analytics engine tracks repeat spend and transaction frequency, turning loyalty into a measurable growth engine.",
      icon: <BarChart3 className="text-tertiary" size={32} />,
      color: "border-tertiary/20 bg-tertiary/5"
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 md:px-12">
        
        {/* Header */}
        <div className="mb-16 relative">
          <div className="absolute -left-4 top-0 w-1 h-full bg-primary rounded-full opacity-20 hidden md:block"></div>
          <h2 className="text-3xl md:text-5xl font-black text-tertiary mb-4 leading-tight uppercase">
            Built for <span className="text-primary italic">Growth.</span> <br />
            Driven by <span className="text-secondary">Data.</span>
          </h2>
          <p className="text-gray-500 font-bold uppercase tracking-[0.2em] text-xs">
            The Infrastructure layer for merchant rewards in Africa
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Subtle connecting line decoration */}
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gray-100 -z-10 hidden md:block"></div>
          
          {features.map((f, i) => (
            <div 
              key={i} 
              className={`p-10 rounded-[3rem] border-2 ${f.color} transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 group bg-white`}
            >
              <div className="mb-8 p-4 bg-white rounded-2xl w-fit shadow-lg shadow-gray-100 group-hover:scale-110 transition-transform duration-500">
                {f.icon}
              </div>
              <h3 className="text-2xl font-black text-tertiary mb-4 uppercase tracking-tight">{f.title}</h3>
              <p className="text-gray-500 leading-relaxed font-medium text-sm">
                {f.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Tech Trust Banner */}
        <div className="mt-20 p-10 rounded-[3rem] bg-tertiary relative overflow-hidden group">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-32 -mt-32 transition-colors group-hover:bg-primary/20"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex items-center gap-8">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-primary backdrop-blur-sm">
                <ShieldCheck size={32} />
              </div>
              <div>
                  <h4 className="text-xl font-black text-white uppercase tracking-tight">Innovative & Collaborative</h4>
                  <p className="text-gray-400 text-sm font-medium">Supporting Visa's priority to drive everyday spend and strengthen merchant relationships.</p>
              </div>
            </div>
            
            <div className="flex items-center gap-12">
              <div className="flex flex-col items-center">
                <span className="text-white font-black italic text-2xl tracking-tighter opacity-50 uppercase">Visa</span>
                <span className="text-[8px] text-primary font-bold uppercase tracking-[0.3em]">Native Layer</span>
              </div>
              <div className="h-10 w-[1px] bg-white/10 hidden md:block"></div>
              <div className="flex flex-col items-center">
                <span className="text-white font-black text-2xl tracking-tighter opacity-50 uppercase">PCI DSS</span>
                <span className="text-[8px] text-secondary font-bold uppercase tracking-[0.3em]">Certified</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Features;