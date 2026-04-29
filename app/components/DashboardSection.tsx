'use client';

import { motion } from 'motion/react';
import { ArrowRight, BarChart2, Video, MessageSquare, PlaySquare, Subtitles, Copyright, DollarSign, Settings, HeadphonesIcon } from 'lucide-react';

export function DashboardSection() {
  return (
    <section className="w-full py-24 md:py-32 px-6 relative flex flex-col items-center" id="ozellikler">
      
      {/* Top Titles */}
      <div className="w-full max-w-5xl flex flex-col items-center text-center mb-16 md:mb-24">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[#a3a3a3] uppercase tracking-[0.2em] text-sm font-semibold mb-6"
        >
          SADECE BİRKAÇ HAFTA YETERLİ
        </motion.p>
        <motion.h2 
          initial={{ opacity: 0, y: 30, filter: 'blur(5px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-medium text-white tracking-tight leading-[1.05] max-w-4xl mx-auto"
        >
          Para kazanmak için yıllarca deneme yanılma yapmak zorunda değilsiniz.
        </motion.h2>
      </div>

      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-20 items-center">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring", stiffness: 70, damping: 20 }}
          className="flex flex-col gap-8"
        >
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.1] tracking-tight">
            Birkaç haftalık odaklanma, sizi dropshipping ve içerik üretiminde rakiplerinizin yıllarca ulaşamadığı yere taşır.
          </h3>
          <p className="text-[#a3a3a3] text-lg lg:text-xl leading-relaxed max-w-lg font-light">
            Sıfırdan gelir elde etmek artık hayal değil. Dropshipping'de doğru ürünü bulmaktan, içerik üretimiyle kitleye ulaşmaya kadar ihtiyacınız olan her şeyi tek platformda sunuyoruz.
          </p>
          
          <div className="mt-4">
            <motion.a 
              href="https://whop.com/stoid-evolution" target="_blank" rel="noopener noreferrer"
              whileHover={{ scale: 1.05, backgroundColor: '#ffffff', color: '#000000' }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-5 bg-[#171717] text-white rounded-[4px] border border-white/10 shadow-2xl flex items-center justify-center gap-3 text-sm font-semibold tracking-wide uppercase transition-colors duration-300 group inline-flex"
            >
              FETİHE BAŞLA
              <ArrowRight className="w-5 h-5 text-white group-hover:text-black group-hover:translate-x-1 transition-all" strokeWidth={2.5} />
            </motion.a>
          </div>
        </motion.div>

        {/* Right Content - Dashboard Image */}
        <motion.div 
          initial={{ opacity: 0, x: 50, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring", stiffness: 70, damping: 20, delay: 0.1 }}
          className="relative w-full rounded-2xl overflow-hidden flex group"
        >
          <div className="w-full block transform transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 focus:outline-none relative">
            <div className="absolute inset-0 bg-[#ffffff] rounded-2xl opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-10 translate-y-3" />
            <img src="https://i.hizliresim.com/kq29odw.png" alt="Stoik Dashboard" className="w-full h-auto rounded-2xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] border border-white/10 relative z-10" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
