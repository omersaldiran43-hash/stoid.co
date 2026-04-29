'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function FocusSection() {
  return (
    <section className="w-full py-32 md:py-40 px-6 flex flex-col items-center bg-[#0a0a0a]" id="focus">
      <div className="w-full max-w-7xl flex flex-col items-center">
        {/* Top Centered Text */}
        <div className="text-center mb-32 flex flex-col items-center">
          <motion.h3 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#888] uppercase tracking-[0.2em] text-sm md:text-base font-medium mb-6"
          >
            SADECE BİRKAÇ HAFTA YETERLİ
          </motion.h3>
          <motion.h2 
            initial={{ opacity: 0, y: 30, filter: 'blur(5px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[7rem] font-medium text-white tracking-tighter leading-[0.95]"
          >
            İyi olmak için <br /> yıllara ihtiyacınız yok
          </motion.h2>
        </div>

        {/* Left/Right Split Layout */}
        <div className="flex flex-col xl:flex-row w-full gap-16 xl:gap-8 items-center xl:items-start justify-between">
          
          {/* Left Text Block */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring", stiffness: 70, damping: 20 }}
            className="w-full xl:w-[45%] flex flex-col items-start pt-4"
          >
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6, type: "spring" }}
              className="text-[2.5rem] md:text-5xl lg:text-[54px] font-semibold text-white mb-6 leading-[1.1] tracking-tight"
            >
              Birkaç haftalık odaklanma sizi hedefe ulaştıracaktır.
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6, type: "spring" }}
              className="text-[#a3a3a3] text-lg lg:text-xl leading-relaxed mb-12 font-light"
            >
              Sosyal medyayı öğrenmeniz için ihtiyacınız olan kesin rehberliği ve bilgiyi size sunacağız. Sosyal medya yolculuğunuzda size yardımcı olacak en iyi kaynakları sunuyoruz.
            </motion.p>
            <motion.a 
              href="https://whop.com/stoid-evolution" target="_blank" rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6, type: "spring" }}
              whileHover={{ scale: 1.05, backgroundColor: '#ffffff', color: '#000000' }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex px-8 py-4 bg-[#171717] text-[#ececec] rounded-[4px] border border-white/10 shadow-2xl items-center justify-center gap-3 text-sm font-semibold tracking-wide uppercase transition-colors duration-300 group"
            >
              FETİHE BAŞLA
              <ArrowRight className="w-5 h-5 text-white group-hover:text-black group-hover:translate-x-1 transition-all" strokeWidth={2.5} />
            </motion.a>
          </motion.div>

          {/* Right YouTube Studio Analytics Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring", stiffness: 70, damping: 20, delay: 0.1 }}
            className="w-full xl:w-[55%] flex justify-end"
          >
            <a 
              href="https://hizliresim.com/kb3bvbg" 
              target="_blank" 
              rel="noreferrer" 
              className="w-full max-w-[850px] block transition-all duration-700 ease-out hover:scale-105 hover:-translate-y-2 focus:outline-none relative group"
            >
              <div className="absolute inset-0 bg-[#3ea6ff] rounded-2xl opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-10 translate-y-3" />
              <img 
                src="https://i.hizliresim.com/kb3bvbg.png" 
                alt="ff" 
                className="w-full h-auto rounded-2xl border border-white/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] object-cover relative z-10" 
              />
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
