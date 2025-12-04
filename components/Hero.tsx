import React from 'react';
import { ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-bg.jpeg"
          alt="Luxury Colombian Experience"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-purple-950/80 via-purple-950/70 to-purple-950"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-purple-950/90 to-transparent"></div>
        
        {/* Animated Pink/Gold Ambient Glows */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gold-400/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="max-w-4xl mx-auto text-center md:text-left md:mx-0">
          <div className="inline-block mb-4 px-3 py-1 border border-gold-400/30 rounded-full bg-purple-950/30 backdrop-blur-sm">
            <span className="text-[10px] uppercase tracking-[0.3em] text-gold-200">Private & Confidential</span>
          </div>
          
          <h1 className="font-display font-medium text-4xl md:text-6xl lg:text-7xl leading-tight text-white mb-6">
            EXCLUSIVE <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-gold-400 italic font-serif pr-2">RELAXATION</span> <br />
            FOR DISCERNING GENTLEMEN IN MEDELLÍN
          </h1>
          
          <p className="font-sans font-light text-gray-300 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed md:ml-1 border-l-2 border-pink-500/50 pl-6">
            Experience premium private wellness in a discreet, upscale environment tailored for international visitors. Your comfort, privacy, and satisfaction are our utmost priority.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#services" 
              className="group relative px-8 py-4 bg-gradient-to-r from-gold-600 to-gold-400 text-purple-950 font-bold tracking-widest text-sm uppercase transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(201,169,101,0.4)] overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                View Services <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </a>
            
            <a 
              href="#contact" 
              className="px-8 py-4 bg-transparent border border-pink-500/30 text-gold-200 font-bold tracking-widest text-sm uppercase transition-all duration-300 hover:bg-pink-500/10 hover:border-pink-500 hover:text-white flex items-center justify-center gap-2"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce opacity-50">
        <span className="text-[10px] uppercase tracking-widest text-gold-400 mb-2">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold-400 to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;