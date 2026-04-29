'use client';

import { motion } from 'motion/react';
import { Clock } from 'lucide-react';
import Link from 'next/link';

export function TopBanner() {
  return (
    <motion.div 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full bg-[#3a3a3a] text-[#ededed] py-2 px-4 flex items-center justify-center text-xs sm:text-sm font-medium"
      id="top-banner"
    >
      <div className="flex items-center gap-2">
        <Clock className="w-4 h-4" />
        <span>FİYAT ARTIŞINDAN ÖNCE SINIRLI SÜRE</span>
        <a href="https://whop.com/stoid-evolution" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white transition-colors duration-200">
          ŞİMDİ KATILIN
        </a>
      </div>
    </motion.div>
  );
}
