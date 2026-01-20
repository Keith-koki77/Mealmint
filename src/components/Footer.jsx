import React from 'react';
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#070707] text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-16">

          {/* Brand */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-2xl font-extrabold tracking-tight">
              MEAL<span className="text-primary">MINT</span>
            </h2>

            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Mealmint is the loyalty infrastructure layer connecting payments,
              rewards, and customer relationships in the modern economy.
            </p>

            <div className="flex items-center gap-6 pt-2">
              {[Facebook, Instagram, Linkedin].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="text-gray-500 hover:text-white transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">

            {/* Platform */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-6">
                Platform
              </h4>
              <ul className="space-y-4 text-sm text-gray-400">
                {['For Customers', 'For Merchants', 'Security'].map(link => (
                  <li key={link}>
                    <a href="#" className="hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-6">
                Company
              </h4>
              <ul className="space-y-4 text-sm text-gray-400">
                {['About', 'Privacy', 'Terms'].map(link => (
                  <li key={link}>
                    <a href="#" className="hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-6">
                Contact
              </h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex items-center gap-3">
                  <Mail size={14} className="text-primary" />
                  <a href="mailto:mealmint@gmail.com">mealmint@gmail.com</a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={14} className="text-primary" />
                  <span>+254 726 746 234</span>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin size={14} className="text-primary" />
                  <span>Nairobi, Kenya</span>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-gray-500">
          <p>© {currentYear} Mealmint. All rights reserved.</p>
          <p>Powered by Visa · PCI-DSS Compliant</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;