'use client';

import { motion } from 'motion/react';
import { Book, Users, ArrowDownToLine, CheckCircle2, Bot } from 'lucide-react';
import { SiDiscord } from 'react-icons/si';

const features = [
  {
    icon: Book,
    title: "Güncel Kurslar"
  },
  {
    icon: Users,
    title: "Benzer Düşüncelere Sahip Topluluk"
  },
  {
    icon: ArrowDownToLine,
    title: "Yüksek Kaliteli Kaynaklar"
  },
  {
    icon: CheckCircle2,
    title: "Verimlilik Özellikleri"
  },
  {
    icon: Bot,
    title: "7/24 Yapay Zeka Desteği"
  }
];

export function FeaturesList() {
  const containerVar = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVar = {
    hidden: { opacity: 0, x: 20 },
    show: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 80, damping: 20 } }
  };

  return (
    <section className="w-full py-24 md:py-32 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center" id="features">
      
      {/* Left: Features Phone Image */}
      <motion.div 
        initial={{ opacity: 0, x: -50, scale: 0.95 }}
        whileInView={{ opacity: 1, x: 0, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, type: "spring", stiffness: 60, damping: 20 }}
        className="relative w-full flex items-center justify-center p-8 group"
      >
        <div className="w-full max-w-[440px] block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 hover:-translate-y-4 focus:outline-none relative">
          <div className="absolute inset-0 bg-[#ffffff] rounded-3xl opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-10 translate-y-3" />
          <img src="https://i.hizliresim.com/dmsuwsp.png" alt="Stoik Mobile View" className="w-full h-auto drop-shadow-[0_30px_60px_rgba(255,255,255,0.05)] relative z-10" />
        </div>
      </motion.div>

      {/* Right: Features Text */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, type: "spring", stiffness: 70, damping: 20 }}
        className="flex flex-col"
      >
        <p className="text-[#a3a3a3] uppercase tracking-[0.2em] text-sm font-semibold mb-4">ERİŞİM SAĞLAYIN</p>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-[1.05] mb-12">
          Yenilikçi <br /> Özellikler
        </h2>

        <motion.div 
          variants={containerVar}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-col gap-4 mb-10"
        >
          {features.map((feature, index) => (
            <motion.div variants={itemVar} key={index} className="flex items-center gap-4 group hover:bg-white/5 p-3 -ml-3 rounded-2xl transition-colors">
              <div className="w-12 h-12 bg-white/10 group-hover:bg-white/20 rounded-xl flex flex-shrink-0 items-center justify-center transition-all duration-300">
                <feature.icon className="w-5 h-5 text-white" strokeWidth={2} />
              </div>
              <span className="text-base md:text-lg font-medium text-[#c0c0c0] group-hover:text-white transition-colors tracking-tight">{feature.title}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

    </section>
  );
}
