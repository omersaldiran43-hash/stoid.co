'use client';

import { motion } from 'motion/react';
import { SiDiscord } from 'react-icons/si';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/app/components/ui/tooltip';

export function FloatingDiscordButton() {
  return (
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 60, damping: 20 }}
      className="fixed bottom-6 right-6 z-50 pointer-events-none"
    >
      <Tooltip>
        <TooltipTrigger asChild>
          <motion.button 
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            className="pointer-events-auto flex items-center gap-3 px-6 py-4 bg-[#0a0a0a] border border-white/20 rounded-2xl text-sm font-semibold text-white shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] hover:shadow-[0_20px_50px_-10px_rgba(255,255,255,0.1)] transition-shadow duration-300"
          >
            <SiDiscord className="w-5 h-5 text-white" />
            Topluluğa katılın!
          </motion.button>
        </TooltipTrigger>
        <TooltipContent side="top">
          <p>Discord sunucumuza katılın</p>
        </TooltipContent>
      </Tooltip>
    </motion.div>
  );
}
