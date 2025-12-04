import React from 'react';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-purple-950 border-t border-white/5 relative overflow-hidden">
      {/* Ambient Background */}
      <div className="absolute inset-0">
        <img
          src="/images/ambient-bg.png"
          alt=""
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-purple-950 via-purple-950/95 to-purple-950"></div>
      </div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center justify-center max-w-4xl mx-auto text-center">
          <Quote className="text-pink-500 w-12 h-12 mb-8 opacity-50" />
          
          <h2 className="font-display text-2xl md:text-3xl text-white mb-12 tracking-wide">
            CLIENT <span className="text-gold-400">EXPERIENCES</span>
          </h2>
          
          <div className="relative">
            <div className="absolute -left-10 top-0 text-6xl text-white/5 font-serif">"</div>
            <p className="text-xl md:text-2xl font-serif italic text-gray-300 leading-relaxed mb-8">
              As an international businessman visiting Medellín, I value discretion and quality. This establishment exceeded my expectations in both areas. The private setting and professional service made my stay truly exceptional.
            </p>
            <div className="absolute -right-10 bottom-0 text-6xl text-white/5 font-serif">"</div>
          </div>
          
          <div className="flex flex-col items-center">
            <span className="text-white font-display uppercase tracking-widest text-sm mb-1">James T.</span>
            <span className="text-gold-400 text-xs uppercase tracking-wider">United States</span>
          </div>
          
          {/* Pagination dots simulation */}
          <div className="flex gap-3 mt-12">
            <div className="w-12 h-1 bg-pink-500 rounded-full"></div>
            <div className="w-2 h-1 bg-white/10 rounded-full"></div>
            <div className="w-2 h-1 bg-white/10 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;