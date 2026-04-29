'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/app/components/ui/tooltip';

export function Hero() {
  return (
    <section className="relative w-full min-h-[calc(100vh-130px)] flex flex-col items-center justify-center overflow-hidden" id="hero">
      {/* Background radial fade for the grid pattern */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 1.5px, transparent 1.5px)',
          backgroundSize: '32px 32px',
          maskImage: 'radial-gradient(ellipse at center, black 10%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 10%, transparent 80%)'
        }}
      />

      {/* Content wrapper with z-index to stay above background */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 flex flex-col items-center text-center mt-[-5vh]">
        <motion.h1 
          initial={{ y: 30, opacity: 0, filter: 'blur(10px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-8xl lg:text-[7rem] font-medium tracking-tighter text-[#f5f5f5] mb-8 leading-[0.95]"
        >
          Algoritmayı Fethet.
        </motion.h1>

        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="text-lg md:text-xl lg:text-2xl text-[#a3a3a3] mb-14 max-w-3xl font-light leading-relaxed tracking-tight"
        >
          İnternette güçlü bir marka oluşturmanın ve viral içerik üretmenin sırlarını keşfedin.
        </motion.p>

        {/* CTA Button Wrapper with symmetrical fading lines */}
        <motion.div 
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="flex flex-col items-center justify-center w-full relative pt-2"
        >
          <div className="flex items-center w-full max-w-[600px]">
            {/* Left fade line */}
            <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-white/30" />
            
            <Tooltip>
              <TooltipTrigger asChild>
                <motion.a 
                  href="https://whop.com/stoid-evolution" target="_blank" rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, backgroundColor: '#ffffff', color: '#000000' }}
                  whileTap={{ scale: 0.98 }}
                  className="mx-6 px-10 py-5 bg-[#171717]/80 backdrop-blur-md text-[#ececec] rounded border border-white/10 shadow-[0_0_40px_-10px_rgba(255,255,255,0.1)] flex items-center justify-center gap-3 text-sm md:text-base font-semibold tracking-[0.2em] uppercase transition-colors duration-500 group"
                >
                  FETİHE BAŞLA
                  <ArrowRight className="w-5 h-5 text-white group-hover:text-black transition-colors duration-500" strokeWidth={2.5} />
                </motion.a>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <p>Eğitimlerimizi detaylı inceleyin</p>
              </TooltipContent>
            </Tooltip>
            
            {/* Right fade line */}
            <div className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-white/30" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
