'use client';

import { motion } from 'motion/react';

export function BottomCtaSection() {
  return (
    <section className="w-full py-32 md:py-48 px-6 flex justify-center" id="bottom-cta">
      <div className="w-full max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 50, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring", stiffness: 80, damping: 20 }}
          className="w-full relative flex flex-col items-center justify-center group"
        >
          <div className="relative z-10 w-full flex items-center justify-center">
             <div className="w-full max-w-6xl flex items-center justify-center focus:outline-none">
               <img src="https://i.hizliresim.com/68eshst.png" alt="ff" className="w-full h-auto object-contain drop-shadow-[0_0_80px_rgba(255,255,255,0.15)] block" />
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

