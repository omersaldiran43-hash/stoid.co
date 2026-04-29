'use client';

import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/app/components/ui/tooltip';

export function PricingSection() {
  const features = [
    "Kapsamlı Kurslar",
    "Özel Kaynaklar",
    "Yapay Zeka Araçları",
    "Seçkin Toplum",
    "Canlı Yayınlar",
    "Sürekli Güncellemeler"
  ];

  const containerVar = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVar = {
    hidden: { opacity: 0, x: -10 },
    show: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 100 } }
  };

  return (
    <section className="w-full py-24 md:py-32 px-6 flex flex-col items-center" id="pricing">
      <div className="w-full max-w-4xl flex flex-col items-center text-center">
        <motion.h3 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[#999] uppercase tracking-[0.2em] text-sm font-medium mb-6"
        >
          %1'LİK KESİME KATILIN
        </motion.h3>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white tracking-tight mb-16 leading-[1.05]"
        >
          Potansiyelini Keşfet
        </motion.h2>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, type: "spring", stiffness: 80, damping: 20 }}
          whileHover={{ y: -5 }}
          className="w-full bg-[#0a0a0a] rounded-3xl border border-white/5 overflow-hidden flex flex-col shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] transition-shadow duration-500 hover:shadow-[0_30px_80px_-15px_rgba(255,255,255,0.05)]"
        >
          <div className="p-8 md:p-12 flex flex-col md:flex-row justify-between items-start md:items-center border-b border-white/5 gap-6">
            <div className="text-left">
              <h3 className="text-4xl md:text-5xl font-semibold text-white mb-3">Evrim Başlıyor</h3>
              <p className="text-[#888] text-sm md:text-base font-medium">Büyüme yolculuğuna ilk adımı at.</p>
            </div>
            <div className="text-left md:text-right">
              <div className="text-4xl md:text-5xl font-bold text-white flex items-baseline gap-2">
                Ücretsiz
              </div>
            </div>
          </div>

          <div className="p-8 md:p-12 flex flex-col bg-[#050505] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/[0.02] rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            
            <motion.div 
              variants={containerVar}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 gap-y-5 gap-x-8 mb-12 z-10"
            >
              {features.map((f, i) => (
                <motion.div variants={itemVar} key={i} className="flex items-center gap-3 text-white font-medium">
                   <div className="flex-shrink-0 w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                     <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                   </div>
                   {f}
                </motion.div>
              ))}
            </motion.div>

            <Tooltip>
              <TooltipTrigger asChild>
                <div className="w-full md:w-auto mx-auto z-10 block">
                  <motion.a 
                    href="https://whop.com/stoid-evolution" target="_blank" rel="noopener noreferrer"
                    whileHover={{ scale: 1.02, backgroundColor: '#ffffff', color: '#000000' }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full md:w-auto mx-auto px-12 py-5 bg-[#171717] text-[#ececec] rounded border border-white/10 shadow-[0_0_30px_-10px_rgba(255,255,255,0.05)] flex items-center justify-center gap-3 text-sm font-semibold tracking-[0.2em] uppercase transition-colors duration-500 group"
                  >
                    ÜCRETSİZ BAŞLA
                    <ArrowRight className="w-5 h-5 text-white group-hover:text-black transition-colors duration-500" strokeWidth={2.5} />
                  </motion.a>
                </div>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                <p>Hemen kayıt sayfasına yönlendirileceksiniz</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
