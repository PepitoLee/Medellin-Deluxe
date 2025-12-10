import React from 'react';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 relative bg-[#130722] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/services-bg.png"
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#130722] via-[#130722]/90 to-[#130722]"></div>
      </div>
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-purple-900/20 rounded-[100%] blur-[100px]"></div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-display text-3xl md:text-5xl text-white">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-pink-500">SERVICIOS</span> EXCLUSIVOS
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="glass-card rounded-xl group hover:bg-white/5 transition-all duration-500 border border-white/5 hover:border-pink-500/30 overflow-hidden">
            <div className="relative h-48 overflow-hidden">
              <img src="/images/3.jpg" alt="Acompañamiento en tours" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-950 to-transparent"></div>
            </div>
            <div className="p-8">
            <h3 className="font-display text-xl text-white mb-4">Acompañamiento en tours</h3>
            <p className="text-gray-400 font-light text-sm leading-relaxed mb-8">
              Si estás pensando en conocer la ciudad pero no quieres sentirte solo y quieres compañía de una anfitriona que te guiará a conocer mejor la ciudad y estará contigo a donde la lleves.
            </p>
            <div className="flex items-end justify-between border-t border-white/10 pt-6">
              <span className="text-2xl font-serif italic text-gold-400">$150+</span>
              <a href="#contact" className="text-xs uppercase tracking-widest text-white hover:text-pink-500 transition-colors">Conoce a las modelos</a>
            </div>
            </div>
          </div>

          {/* Card 2 - Featured */}
          <div className="glass-card rounded-xl group hover:bg-white/5 transition-all duration-500 border border-gold-400/30 relative transform md:-translate-y-4 shadow-[0_0_50px_rgba(201,169,101,0.1)] overflow-hidden">
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-gold-400 text-purple-950 text-[10px] font-bold uppercase px-4 py-1 tracking-widest rounded-full z-10">Recomendado</div>
            <div className="relative h-48 overflow-hidden">
              <img src="/images/2.jpg" alt="Masajes de relajación" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-950 to-transparent"></div>
            </div>
            <div className="p-8">
            <h3 className="font-display text-xl text-white mb-4">Masajes de relajación profundo</h3>
            <p className="text-gray-400 font-light text-sm leading-relaxed mb-8">
              Un masaje premium y encantador para relajar mente y cuerpo con una de nuestras modelos terapeutas donde conectará contigo con total confianza.
            </p>
            <div className="flex items-end justify-between border-t border-white/10 pt-6">
              <span className="text-3xl font-serif italic text-gold-400 text-glow">$250+</span>
              <a href="#contact" className="px-4 py-2 bg-pink-600/20 text-pink-400 hover:bg-pink-600 hover:text-white text-xs uppercase tracking-widest transition-all rounded-sm border border-pink-500/20">Conoce a las modelos</a>
            </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="glass-card rounded-xl group hover:bg-white/5 transition-all duration-500 border border-white/5 hover:border-pink-500/30 overflow-hidden">
            <div className="relative h-48 overflow-hidden">
              <img src="/images/1.jpg" alt="Cena romántica" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-950 to-transparent"></div>
            </div>
            <div className="p-8">
            <h3 className="font-display text-xl text-white mb-4">Cena romántica</h3>
            <p className="text-gray-400 font-light text-sm leading-relaxed mb-8">
              Estás pensando en salir a cenar y quieres compañía de una modelo para pasar un momento agradable de risas y buena conversación donde ella tomará el papel y será más que una amiga.
            </p>
            <div className="flex items-end justify-between border-t border-white/10 pt-6">
              <span className="text-2xl font-serif italic text-gold-400">$300+</span>
              <a href="#contact" className="text-xs uppercase tracking-widest text-white hover:text-pink-500 transition-colors">Conoce a las modelos</a>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
