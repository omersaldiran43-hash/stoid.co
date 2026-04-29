'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function StatsCtaSection() {
  return (
    <section className="w-full py-32 md:py-48 px-6 flex flex-col items-center relative overflow-hidden bg-black" id="stats">
      {/* Background Soft Abstract Glow */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-30 pointer-events-none">
        <div className="w-[800px] h-[400px] bg-white/5 blur-[120px] rounded-[100%]" />
      </div>

      <div className="relative z-10 w-full max-w-5xl flex flex-col items-center text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 30, filter: 'blur(5px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-5xl lg:text-7xl text-white font-medium tracking-tighter mb-8 leading-[0.95]"
        >
          <span className="text-[#a3a3a3]">Üzerinde </span> 
          <span className="font-bold text-white">5 Milyar </span>
          <span className="text-[#a3a3a3]">İnsanlar</span>
          <br />
          <span className="text-[#a3a3a3]">sosyal medyada </span>
          <span className="font-bold text-white">Her gün</span>
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="text-[#888] text-lg md:text-2xl font-light mb-16 tracking-tight"
        >
          Viral olmak hiç bu kadar kolay olmamıştı.
        </motion.p>

        {/* Button wrapper with animated gradient lines */}
        <motion.div 
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative w-full max-w-[800px] flex flex-col items-center justify-center pt-4"
        >
          <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-y-1/2" />
          
          <motion.a 
            href="https://whop.com/stoid-evolution" target="_blank" rel="noopener noreferrer"
            whileHover={{ scale: 1.05, backgroundColor: '#ffffff', color: '#000000' }}
            whileTap={{ scale: 0.98 }}
            className="relative z-10 mx-auto px-10 py-5 bg-[#171717] text-[#ececec] rounded border border-white/10 shadow-[0_0_40px_-10px_rgba(255,255,255,0.05)] flex items-center justify-center gap-3 text-sm font-semibold tracking-[0.2em] uppercase transition-colors duration-500 group"
          >
            FETİHE BAŞLA
            <ArrowRight className="w-5 h-5 text-white group-hover:text-black transition-colors duration-500" strokeWidth={2.5} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
