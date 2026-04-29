'use client';

import { motion } from 'motion/react';

export function LearningSection() {
  const cards = [
    {
      title: "After Effects Hızlı Kursu",
      description: "After Effects hakkında bilmeniz gereken her şeyi öğrenin.",
      videoOverlayText: ""
    },
    {
      title: "Kısa Formatlı Ustalık Sınıfı",
      description: "Kısa formatlı içerik konusunda en iyi dersleri alın.",
      videoOverlayText: "3\nNo Account Yet?"
    }
  ];

  return (
    <section className="w-full py-24 md:py-32 px-6 flex flex-col items-center" id="learning">
      <div className="w-full max-w-7xl flex flex-col items-center">
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[#a3a3a3] uppercase tracking-[0.2em] text-sm font-semibold mb-6"
        >
          EN İYİ BİLGİLER
        </motion.p>
        
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6, type: "spring" }}
          className="text-5xl md:text-6xl lg:text-7xl font-semibold text-white tracking-tight leading-[1.05] mb-20 text-center"
        >
          Neler öğreneceksiniz?
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 w-full">
          {cards.map((card, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, type: "spring" as const, stiffness: 60, damping: 20, delay: index * 0.1 }}
              whileHover={{ y: -5, boxShadow: '0 20px 40px -10px rgba(0,0,0,0.5)' }}
              className="w-full rounded-2xl border border-white/5 bg-[#0a0a0a] overflow-hidden flex flex-col group cursor-pointer transition-all duration-300"
            >
              {/* Card Header */}
              <div className="p-10 md:p-12 text-center border-b border-white/5 z-10 bg-[#0f0f0f] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none" />
                <h3 className="text-2xl md:text-3xl font-semibold text-[#f5f5f5] mb-4 relative z-10">
                  {card.title}
                </h3>
                <p className="text-[#a3a3a3] text-sm md:text-base font-light relative z-10">
                  {card.description}
                </p>
              </div>

              {/* Video Placeholder Area */}
              <div className="relative w-full aspect-video bg-[#050505] flex items-center justify-center overflow-hidden">
                {/* Wavy/Topographic Background Simulation */}
                <div 
                  className="absolute inset-0 opacity-[0.2] transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
                    backgroundSize: '100px 100px'
                  }}
                />
                
                {/* Overlay Text for Card 2 */}
                {card.videoOverlayText && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white font-bold opacity-30 z-10 pointer-events-none">
                    <span className="text-4xl mb-1">3</span>
                    <span className="text-3xl tracking-wide">No Account Yet?</span>
                  </div>
                )}

                {/* Minimal Solid Play Button */}
                <div className="relative z-20 w-20 h-20 bg-white/5 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:bg-white/10 backdrop-blur-sm border border-white/10">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 md:w-10 md:h-10 text-white translate-x-1 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>

                {/* Bottom Progress Bar Simulation */}
                <div className="absolute bottom-6 left-8 right-8 h-1.5 bg-white/10 rounded-full overflow-hidden flex">
                  <div className="w-1/3 h-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)] transition-all duration-1000 group-hover:w-1/2" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
