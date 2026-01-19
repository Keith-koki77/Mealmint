import React from 'react';
import { Twitter, Instagram, Linkedin, Globe, ShieldCheck } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-white py-20 border-t border-gray-100 overflow-hidden">
      {/* Subtle Brand Blobs */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-8 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1 space-y-6">
            <div className="flex flex-col">
                <span className="text-3xl font-black text-tertiary tracking-tighter">
                MEALMINT
                </span>
                <span className="h-1 w-10 bg-primary rounded-full mt-1"></span>
            </div>
            <p className="text-sm text-gray-500 font-medium leading-relaxed">
              Transforming every meal into a reward. Powered by the Visa network, delivered without the apps.
            </p>
            <div className="flex gap-4">
              {[
                { icon: <Twitter size={18} />, href: "#" },
                { icon: <Instagram size={18} />, href: "#" },
                { icon: <Linkedin size={18} />, href: "#" }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-9 h-9 rounded-xl bg-gray-50 text-gray-400 hover:bg-primary hover:text-white flex items-center justify-center transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links: Diners */}
          <div className="space-y-6">
            <h3 className="text-xs font-bold text-tertiary uppercase tracking-[0.2em]">For Diners</h3>
            <nav className="flex flex-col gap-4">
              {['How it Works', 'Find Restaurants', 'Rewards Guide', 'Security'].map((link) => (
                <a key={link} href="#" className="text-sm font-semibold text-gray-500 hover:text-primary transition-colors">
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Links: Restaurants */}
          <div className="space-y-6">
            <h3 className="text-xs font-bold text-tertiary uppercase tracking-[0.2em]">For Partners</h3>
            <nav className="flex flex-col gap-4">
              {['Merchant Portal', 'Quiet Hour Tools', 'Pricing', 'API Docs'].map((link) => (
                <a key={link} href="#" className="text-sm font-semibold text-gray-500 hover:text-secondary transition-colors">
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Newsletter/Waitlist Section */}
          <div className="space-y-6">
            <h3 className="text-xs font-bold text-tertiary uppercase tracking-[0.2em]">The Mint List</h3>
            <p className="text-sm text-gray-500 font-medium">
              Get notified when we launch in new cities.
            </p>
            <div className="relative">
              <input
                type="email"
                placeholder="email@example.com"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-primary focus:outline-none text-sm transition-all bg-white"
              />
              <button className="mt-3 w-full py-3 bg-tertiary text-white text-xs font-black uppercase tracking-widest rounded-xl hover:bg-primary transition-all duration-300">
                Keep me updated
              </button>
            </div>
          </div>
        </div>
        
        {/* Bottom bar */}
        <div className="pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <div className="text-sm text-gray-400 font-medium">
              © 2026 Mealmint. All rights reserved.
            </div>
            <div className="flex gap-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              <a href="#" className="hover:text-tertiary">Privacy</a>
              <a href="#" className="hover:text-tertiary">Terms</a>
              <a href="#" className="hover:text-tertiary">Cookies</a>
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Global Partner</span>
              <span className="text-lg font-black italic text-blue-800 tracking-tighter">VISA</span>
            </div>
            <div className="h-4 w-[1px] bg-gray-200 hidden md:block"></div>
            <div className="flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-widest">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              Network Online
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;