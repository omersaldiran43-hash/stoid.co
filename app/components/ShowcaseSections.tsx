'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/app/components/ui/tooltip';

const blocks = [
  {
    title: "Kurslar",
    description: "Burada, After Effects düzenlemeleri üzerine detaylı kurslar ve başarı şansınızı artıracak kısa içerikler bulacaksınız.",
    buttonText: "Onlara bir göz atın.",
    reverse: false,
    mockup: (
      <div className="w-full flex group relative">
        <Tooltip>
          <TooltipTrigger asChild>
          <div className="w-full block transform transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:-translate-y-2 focus:outline-none">
            <div className="absolute inset-0 bg-[#3ea6ff] rounded-2xl opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-20 translate-y-3" />
            <img src="https://i.hizliresim.com/qix22ou.png" alt="Kurslar" className="w-full h-auto rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] border border-white/5 relative z-10" />
          </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>Resmi büyük boyutta görüntüle</p>
          </TooltipContent>
        </Tooltip>
      </div>
    )
  },
  {
    title: "Toplum",
    description: "Profesyonellerden rehberlik ve kişisel geri bildirim alın ve benzer düşüncelere sahip kişilerle bağlantılar kurun.",
    reverse: true,
    mockup: (
      <div className="w-full flex group relative">
        <Tooltip>
          <TooltipTrigger asChild>
          <div className="w-full block transform transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:-translate-y-2 focus:outline-none">
            <div className="absolute inset-0 bg-[#ff3e3e] rounded-2xl opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-10 translate-y-3" />
            <img src="https://i.hizliresim.com/6uj1us3.jpg" alt="Toplum" className="w-full h-auto rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] border border-white/5 relative z-10" />
          </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>Resmi büyük boyutta görüntüle</p>
          </TooltipContent>
        </Tooltip>
      </div>
    )
  },
  {
    title: "Kaynaklar",
    description: "200'den fazla ses dosyası, klip, ön ayar ve çok daha fazlasını içeren devasa bir kütüphaneye erişim sağlayın.",
    reverse: false,
    mockup: (
      <div className="w-full flex group relative">
        <Tooltip>
          <TooltipTrigger asChild>
          <div className="w-full block transform transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:-translate-y-2 focus:outline-none">
            <div className="absolute inset-0 bg-[#3eff8e] rounded-2xl opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-10 translate-y-3" />
            <img src="https://i.hizliresim.com/8d8ba42.jpg" alt="Kaynaklar" className="w-full h-auto rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] border border-white/5 relative z-10" />
          </div>
          </TooltipTrigger>
          <TooltipContent>
             <p>Resmi büyük boyutta görüntüle</p>
          </TooltipContent>
        </Tooltip>
      </div>
    )
  },
  {
    title: "Video ve\nYazılı Dersler",
    description: "Değerli içeriklerle dolu hem video hem de yazılı derslerden faydalanın.",
    reverse: true,
    mockup: (
      <div className="w-full flex group relative">
        <Tooltip>
          <TooltipTrigger asChild>
          <div className="w-full block transform transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:-translate-y-2 focus:outline-none">
               <div className="absolute inset-0 bg-[#a63eff] rounded-2xl opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-15 translate-y-3" />
              <img src="https://i.hizliresim.com/g7qyn02.jpg" alt="Video ve Yazılı Dersler" className="w-full h-auto rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] border border-white/5 relative z-10" />
          </div>
          </TooltipTrigger>
          <TooltipContent>
             <p>Resmi büyük boyutta görüntüle</p>
          </TooltipContent>
        </Tooltip>
      </div>
    )
  },
  {
    title: "Dönüştürücüler",
    description: "İşinizi kolaylaştırmak için, tüm büyük sosyal medya platformları için video dönüştürücülerimiz de mevcuttur.",
    reverse: false,
    mockup: (
      <div className="w-full flex group relative">
        <Tooltip>
          <TooltipTrigger asChild>
          <div className="w-full block transform transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:-translate-y-2 focus:outline-none">
            <div className="absolute inset-0 bg-[#ffb73e] rounded-2xl opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-10 translate-y-3" />
            <img src="https://i.hizliresim.com/7hcj4f0.jpg" alt="Dönüştürücüler" className="w-full h-auto rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] border border-white/5 relative z-10" />
          </div>
          </TooltipTrigger>
          <TooltipContent>
             <p>Resmi büyük boyutta görüntüle</p>
          </TooltipContent>
        </Tooltip>
      </div>
    )
  }
];

export function ShowcaseSections() {
  return (
    <section className="w-full py-16 md:py-24 px-6 flex justify-center" id="showcases">
      <div className="w-full max-w-7xl bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] p-8 md:p-16 lg:p-24 flex flex-col gap-16 md:gap-20 shadow-[0_0_80px_-20px_rgba(0,0,0,0.7)]">
        {blocks.map((block, idx) => (
          <div 
            key={idx} 
            className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-24 ${block.reverse ? 'lg:flex-row-reverse' : ''}`}
          >
            {/* Text Content */}
            <motion.div 
              initial={{ opacity: 0, x: block.reverse ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, type: "spring", stiffness: 70, damping: 20 }}
              className="flex-1 flex flex-col max-w-xl"
            >
              <h2 className="text-4xl md:text-[3.5rem] lg:text-[4.5rem] font-semibold text-white mb-6 leading-[1.05] whitespace-pre-line tracking-tight">
                {block.title}
              </h2>
              <p className="text-[#a3a3a3] text-lg lg:text-xl font-light leading-relaxed mb-10 max-w-lg">
                {block.description}
              </p>
              {block.buttonText && (
                <div>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <motion.button 
                        whileHover={{ scale: 1.05, backgroundColor: '#ffffff', color: '#000000' }}
                        whileTap={{ scale: 0.98 }}
                        className="bg-white text-black font-semibold tracking-wide text-sm px-8 py-4 rounded-[4px] flex items-center justify-center gap-2 transition-colors shadow-xl group"
                      >
                        {block.buttonText} <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300" strokeWidth={2.5} />
                      </motion.button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Kurs içeriklerini inceleyin</p>
                    </TooltipContent>
                  </Tooltip>
                </div>
              )}
            </motion.div>

            {/* Mockup Content */}
            <motion.div 
              initial={{ opacity: 0, x: block.reverse ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, type: "spring", stiffness: 70, damping: 20, delay: 0.1 }}
              className="flex-1 w-full"
            >
              {block.mockup}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
