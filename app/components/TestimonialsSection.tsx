'use client';

import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SiDiscord } from 'react-icons/si';

const testimonials = [
  {
    text: "Yükseltmeyi düşünen herkese tavsiye ederim. Sadece 15 dakikadır üyeyim ve harika, videolarınıza dahil edebileceğiniz çok sayıda rehber ve içerik var, ayrıca iletişim kurabileceğiniz harika insanlar da mevcut.",
    name: "Ozzy",
    icon: <SiDiscord className="w-5 h-5 text-white" />,
    iconBg: "bg-[#5865F2]"
  },
  {
    text: "Video düzenlemeye yeni başladıysanız ve bire bir yardım ve geri bildirim alabileceğiniz bir yer arıyorsanız, doğru yerdesiniz. Çalışanlar son derece misafirperver ve sohbet etmek için harika. Sadece yardım sağlamakla kalmıyorlar, aynı zamanda öğrenmenizi hızlandırmak için yaratıcı fikirler ve denetimli eğitimler de sunuyorlar. Koçluk görüşmeleri, videolarımın her biri hakkında kişiselleştirilmiş geri bildirim almakta oldukça yardımcı oldu.",
    name: "Bilgi Savaşı",
    image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100&h=100"
  },
  {
    text: "Mükemmel! Sizden rehber almak, yaptığım en iyi fikir ve yatırım oldu, gerçekten çok çok çok teşekkür ederim.",
    name: "Son Asi",
    icon: "♟",
    iconBg: "bg-black border border-white/20"
  }
];

export function TestimonialsSection() {
  const containerVar = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVar = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 80, damping: 20 } }
  };

  return (
    <section className="w-full py-24 md:py-32 px-6 flex flex-col items-center" id="testimonials">
      <div className="w-full max-w-7xl flex flex-col items-center">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, type: "spring" }}
          className="text-4xl md:text-5xl lg:text-[4.5rem] font-semibold text-white text-center mb-6 tracking-tight leading-[1.05]"
        >
          Yüzlerce Kullanıcıların birçoğu<br />bizim hakkımızda konuşuyor.
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-[#a3a3a3] text-lg font-light mb-16 tracking-wide"
        >
          İşte bazı kişilerin söyledikleri.
        </motion.p>

        <div className="relative w-full flex items-center justify-center">
           {/* Left Arrow */}
           <button className="hidden md:flex absolute -left-4 lg:-left-12 z-20 w-12 h-12 rounded-full bg-[#171717] border border-white/10 hover:bg-[#242424] items-center justify-center text-white transition-all transform hover:scale-110 active:scale-95 shadow-xl">
              <ArrowLeft className="w-5 h-5" />
           </button>

           <motion.div 
             variants={containerVar}
             initial="hidden"
             whileInView="show"
             viewport={{ once: true }}
             className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full relative z-10"
           >
             {testimonials.map((t, i) => (
               <motion.div 
                 variants={itemVar}
                 key={i}
                 whileHover={{ y: -5, boxShadow: '0 20px 40px -10px rgba(0,0,0,0.5)' }}
                 className="flex flex-col justify-between p-8 md:p-10 rounded-2xl border border-white/5 bg-[#0a0a0a] transition-all duration-300 relative min-h-[350px]"
               >
                 <p className="text-[#d4d4d4] text-base leading-relaxed mb-8 font-light italic">
                   "{t.text}"
                 </p>
                 <div className="flex items-center gap-4 mt-auto">
                   {t.image ? (
                     <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10 shrink-0">
                       <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                     </div>
                   ) : (
                     <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white shrink-0 shadow-lg ${t.iconBg}`}>
                       {t.icon}
                     </div>
                   )}
                   <div className="text-white font-medium">{t.name}</div>
                 </div>
               </motion.div>
             ))}
           </motion.div>

           {/* Right Arrow */}
           <button className="hidden md:flex absolute -right-4 lg:-right-12 z-20 w-12 h-12 rounded-full bg-white text-black hover:bg-gray-200 border border-transparent items-center justify-center transition-all transform hover:scale-110 active:scale-95 shadow-xl">
              <ArrowRight className="w-5 h-5" />
           </button>
        </div>
      </div>
    </section>
  );
}
