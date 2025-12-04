import React from 'react';
import { Crown } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-purple-950 pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-12">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3">
             <div className="w-12 h-12 rounded-full border border-gold-400/30 flex items-center justify-center bg-purple-950">
                <Crown className="text-gold-400 w-6 h-6" />
             </div>
             <div className="flex flex-col">
                <span className="font-display font-bold text-xl tracking-wider text-white">MEDELLÍN</span>
                <span className="text-xs tracking-[0.2em] text-gold-400 uppercase">Gentlemen's Club</span>
             </div>
          </div>

          {/* Links */}
          <div className="flex gap-20">
            <div>
              <h3 className="text-white font-display text-sm uppercase tracking-widest mb-6 border-l-2 border-pink-500 pl-3">Services</h3>
              <ul className="space-y-4">
                <li><a href="#services" className="text-gray-500 hover:text-gold-400 transition-colors text-sm">Private Sessions</a></li>
                <li><a href="#services" className="text-gray-500 hover:text-gold-400 transition-colors text-sm">Executive Packages</a></li>
                <li><a href="#services" className="text-gray-500 hover:text-gold-400 transition-colors text-sm">VIP Outcall</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-display text-sm uppercase tracking-widest mb-6 border-l-2 border-pink-500 pl-3">Information</h3>
              <ul className="space-y-4">
                <li><a href="#about" className="text-gray-500 hover:text-gold-400 transition-colors text-sm">Privacy & Discretion</a></li>
                <li><a href="#contact" className="text-gray-500 hover:text-gold-400 transition-colors text-sm">Booking Process</a></li>
                <li><a href="#contact" className="text-gray-500 hover:text-gold-400 transition-colors text-sm">FAQ</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
          <p>© 2023 Medellín Gentlemen's Club. All rights reserved. | This is a fictional website for academic analysis only.</p>
          <p className="mt-2 md:mt-0">This site examines cultural communication patterns and does not represent an actual business.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;