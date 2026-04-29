'use client';

import { motion } from 'motion/react';
import { Play } from 'lucide-react';

export function VideoSection() {
  return (
    <section className="w-full py-24 flex items-center justify-center px-6 relative" id="video">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-5xl aspect-video rounded-lg relative overflow-hidden group cursor-pointer border border-white/5"
      >
        {/* Abstract dark gradient background for the video placeholder */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#2a2a2a] via-[#111111] to-black" />
        
        {/* Faint subtle grid inside video */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255, 255, 255, 1) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* Tree silhouette (faint) at bottom */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-10 pointer-events-none w-64 h-32 flex items-end justify-center">
           <svg viewBox="0 0 24 24" fill="currentColor" className="w-32 h-32 text-white">
             <path d="M12 2L8 8h3v4H7v2h4v8h2v-8h4v-2h-4V8h3L12 2z" />
             {/* A more actual tree like shape could be complex, let's use a simpler one or just a blur */}
           </svg>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 transition-transform duration-500 group-hover:scale-105">
          <div className="text-[#a3a3a3] text-sm font-medium tracking-widest mb-2 z-20">2.0</div>
          
          <div className="relative">
             {/* STOIC Text Behind Play Button */}
             <div className="text-[6rem] md:text-[8rem] lg:text-[10rem] font-bold text-transparent tracking-tighter leading-none opacity-40 select-none pb-4" 
                  style={{ WebkitTextStroke: '2px rgba(255,255,255,0.3)' }}>
               STOIC
             </div>
             
             {/* Play Icon - Absolute Centered over STOIC */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-24 md:h-24 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 shadow-[0_0_50px_rgba(255,255,255,0.1)] transition-all duration-300 group-hover:bg-white/20 group-hover:shadow-[0_0_80px_rgba(255,255,255,0.2)]">
               <Play className="w-10 h-10 md:w-12 md:h-12 text-white fill-white ml-2" />
             </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
