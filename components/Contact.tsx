import React, { FormEvent } from 'react';
import { Mail, Clock, Phone } from 'lucide-react';

const Contact: React.FC = () => {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message. We will contact you discreetly within 24 hours via your preferred method.');
    const form = e.target as HTMLFormElement;
    form.reset();
  };

  return (
    <section id="contact" className="py-24 bg-[#0f0518] relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/ambient-bg.png"
          alt=""
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0518] via-[#0f0518]/95 to-[#0f0518]"></div>
      </div>
      {/* Background radial gradient */}
      <div className="absolute bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-pink-900/10 to-transparent pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <h2 className="section-title text-center font-display text-4xl text-white mb-20">
          CONTACT <span className="text-pink-500">US</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info Column */}
          <div className="space-y-12">
            <div>
              <h3 className="text-3xl font-light text-white mb-6">
                Get in Touch <span className="text-gold-400 font-serif italic">Privately</span>
              </h3>
              <p className="text-gray-400 font-light leading-relaxed">
                We prioritize your privacy and respond promptly to all inquiries. Contact us via your preferred method for discreet, personalized service.
              </p>
            </div>

            <div className="space-y-8">
              {/* WhatsApp */}
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-gold-400 transition-colors">
                  <Phone className="text-gold-400 w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-display text-lg mb-1">WhatsApp (Primary)</h4>
                  <p className="text-gray-300 font-mono text-lg">+57 XXX XXX XXXX</p>
                  <p className="text-pink-500/70 text-xs mt-1">Fastest response - Recommended</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-gold-400 transition-colors">
                  <Mail className="text-gold-400 w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-display text-lg mb-1">Email</h4>
                  <p className="text-gray-300">contact@medellingentlemensclub.com</p>
                </div>
              </div>

              {/* Availability */}
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-gold-400 transition-colors">
                  <Clock className="text-gold-400 w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white font-display text-lg mb-1">Availability</h4>
                  <p className="text-gray-300">24/7 by appointment</p>
                  <p className="text-gray-500 text-xs mt-1">Discreet in-call & outcall services</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="bg-white/5 p-10 rounded-sm border border-white/5 backdrop-blur-sm">
            <h3 className="text-2xl font-light text-white mb-8">
              Send a <span className="text-gold-400 font-serif italic">Private Message</span>
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="group">
                <label htmlFor="name" className="block text-xs uppercase tracking-widest text-gray-500 mb-2 group-focus-within:text-pink-500 transition-colors">Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full bg-transparent border-b border-gray-700 text-white p-3 focus:outline-none focus:border-pink-500 transition-colors placeholder-gray-700"
                  placeholder="First name only is acceptable"
                  required
                />
              </div>

              <div className="group">
                <label htmlFor="contact" className="block text-xs uppercase tracking-widest text-gray-500 mb-2 group-focus-within:text-pink-500 transition-colors">WhatsApp or Email</label>
                <input 
                  type="text" 
                  id="contact" 
                  className="w-full bg-transparent border-b border-gray-700 text-white p-3 focus:outline-none focus:border-pink-500 transition-colors placeholder-gray-700"
                  placeholder="How we can contact you"
                  required
                />
              </div>

              <div className="group">
                <label htmlFor="message" className="block text-xs uppercase tracking-widest text-gray-500 mb-2 group-focus-within:text-pink-500 transition-colors">Your Request</label>
                <textarea 
                  id="message" 
                  rows={4} 
                  className="w-full bg-transparent border-b border-gray-700 text-white p-3 focus:outline-none focus:border-pink-500 transition-colors placeholder-gray-700 resize-none"
                  placeholder="Please describe what you're looking for..."
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full mt-8 py-4 bg-gradient-to-r from-gold-500 to-gold-400 text-purple-950 font-bold tracking-widest text-sm uppercase hover:shadow-[0_0_20px_rgba(201,169,101,0.4)] transition-all duration-300"
              >
                Send Private Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;