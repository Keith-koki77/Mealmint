import React from 'react';
import { Twitter, Instagram, Linkedin, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';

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
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mt-2 italic">
                  Innovative & Collaborative
                </span>
            </div>
            <p className="text-sm text-gray-500 font-medium leading-relaxed">
              Building the loyalty layer for everyday card payments. Helping merchants grow, customers earn, and partners win.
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

          {/* Contact Details (From Deck) */}
          <div className="space-y-6">
            <h3 className="text-xs font-bold text-tertiary uppercase tracking-[0.2em]">Contact Us</h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-sm text-gray-500 font-semibold group cursor-pointer">
                <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <MapPin size={16} />
                </div>
                Nairobi, Kenya
              </div>
              <a href="mailto:hello@mealmint.co" className="flex items-center gap-3 text-sm text-gray-500 font-semibold group">
                <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <Mail size={16} />
                </div>
                hello@mealmint.co
              </a>
              <div className="flex items-center gap-3 text-sm text-gray-500 font-semibold group">
                <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <Phone size={16} />
                </div>
                +254 726 746 234
              </div>
            </div>
          </div>

          {/* Links: Infrastructure */}
          <div className="space-y-6">
            <h3 className="text-xs font-bold text-tertiary uppercase tracking-[0.2em]">Infrastructure</h3>
            <nav className="flex flex-col gap-4">
              {['Visa-Native Layer', 'Merchant Analytics', 'Card-Linked Rewards', 'Security Standards'].map((link) => (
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
              Stay updated on our Visa-led merchant infrastructure rollouts.
            </p>
            <div className="relative">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-100 focus:border-primary focus:outline-none text-sm transition-all bg-white font-medium"
              />
              <button className="mt-3 w-full py-3 bg-tertiary text-white text-xs font-black uppercase tracking-widest rounded-xl hover:bg-primary transition-all duration-300 shadow-lg shadow-tertiary/10">
                Join the Waitlist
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
              <a href="#" className="hover:text-tertiary">Privacy Policy</a>
              <a href="#" className="hover:text-tertiary">Terms of Service</a>
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.2em]">Visa-Led Platform</span>
              <div className="px-3 py-1 bg-gray-50 rounded-md border border-gray-100">
                <span className="text-lg font-black italic text-[#1a1f71] tracking-tighter">VISA</span>
              </div>
            </div>
            <div className="h-4 w-[1px] bg-gray-200 hidden md:block"></div>
            <div className="flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-widest">
              <ShieldCheck size={14} />
              Bank-Grade Security
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;