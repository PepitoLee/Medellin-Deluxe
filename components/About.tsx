import React, { useState, useEffect } from 'react';

const images = [
  '/images/about-main.png',
  '/images/about-slide-1.png',
  '/images/about-slide-2.jpeg',
];

const About: React.FC = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3500); // Rotate every 3.5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="py-24 bg-purple-950 relative">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-b from-purple-900/20 to-transparent opacity-30"></div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">

          {/* Content Side */}
          <div className="lg:w-1/2 order-2 lg:order-1">
            <h2 className="font-display text-3xl md:text-5xl text-white mb-8">
              PRIVATE & <span className="text-pink-500 italic font-serif">DISCREET</span>
            </h2>

            <div className="space-y-6 text-gray-400 font-light leading-relaxed">
              <h3 className="text-xl text-gold-400 font-medium tracking-wide">Your Safe Haven in Medellín</h3>

              <p>
                We understand that international travelers seek exceptional experiences that respect their need for privacy and exclusivity. Our private club offers a sanctuary where discerning gentlemen can unwind in complete confidence.
              </p>

              <p>
                Located in an exclusive area of Medellín, our facility is designed with your discretion in mind. From private entrances to personalized sessions, every detail ensures your visit remains confidential and tailored to your preferences.
              </p>

              <p>
                Our team is carefully selected to provide professional, attentive service while maintaining the highest standards of privacy. We specialize in accommodating the unique needs of international visitors to Colombia.
              </p>

              <div className="pt-6">
                <a
                  href="#contact"
                  className="inline-block text-sm uppercase tracking-widest text-gold-400 border-b border-gold-400/30 pb-1 hover:text-pink-500 hover:border-pink-500 transition-all duration-300"
                >
                  Request Information
                </a>
              </div>
            </div>
          </div>

          {/* Image Side - Carousel */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2 relative group">
            <div className="absolute -inset-4 border border-gold-400/20 rounded-sm translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500 hidden md:block"></div>
            <div className="relative h-[350px] md:h-[450px] lg:h-[500px] w-full bg-slate-900 overflow-hidden rounded-sm shadow-2xl">
              {/* Image Stack */}
              {images.map((src, index) => (
                <img
                  key={src}
                  src={src}
                  alt={`Exclusive Colombian Experience ${index + 1}`}
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
                    index === currentImage
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-105'
                  }`}
                />
              ))}

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-purple-950 via-transparent to-transparent opacity-80"></div>

              {/* Image Label */}
              <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 border-l-2 border-pink-500 pl-3 md:pl-4 z-10">
                <p className="text-white font-display text-base md:text-lg">Premium Experience</p>
                <p className="text-gray-400 text-[10px] md:text-xs uppercase tracking-widest">Medellín, Colombia</p>
              </div>

              {/* Carousel Indicators */}
              <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 flex gap-2 z-10">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImage(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentImage
                        ? 'bg-gold-400 w-6'
                        : 'bg-white/30 hover:bg-white/50'
                    }`}
                    aria-label={`View image ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
