'use client';

import { motion } from 'motion/react';

export function AccessSection() {
  return (
    <section className="w-full pt-32 pb-40 md:pt-40 md:pb-48 px-6 flex flex-col items-center bg-[#050505] relative" id="access">
      <div className="w-full max-w-5xl flex flex-col items-center text-center relative z-10">
        <motion.h3 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[#a3a3a3] text-sm md:text-base tracking-[0.25em] uppercase font-semibold mb-6"
        >
          TAM ERİŞİM ELDE EDİN
        </motion.h3>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30, scale: 0.95, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="text-5xl md:text-[5rem] lg:text-[6rem] font-medium text-white tracking-tighter leading-[0.9] mb-12"
        >
          Gücü EVOLUTION 2.0 Alın
        </motion.h1>

        {/* Fade Line */}
        <motion.div 
          initial={{ opacity: 0, scaleX: 0, filter: "blur(5px)" }}
          whileInView={{ opacity: 1, scaleX: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-white/60 to-transparent"
        />
      </div>
    </section>
  );
}
