'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { UserCircle2 } from 'lucide-react';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/app/components/ui/tooltip';

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
      className="w-full px-6 py-5 flex items-center justify-between max-w-7xl mx-auto"
      id="navbar"
    >
      <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
        <img src="https://i.hizliresim.com/l0tysmn.png" alt="Stoik Logo" className="h-8 w-auto object-contain" />
      </Link>

      <nav className="hidden md:flex items-center gap-8 text-[#a3a3a3] font-medium text-sm">
        <Link href="#ozellikler" className="hover:text-white transition-colors duration-200">
          Özellikler
        </Link>
        <Link href="#fiyatlandirma" className="hover:text-white transition-colors duration-200">
          Fiyatlandırma
        </Link>
        <Link href="#kurslar" className="hover:text-white transition-colors duration-200">
          Kurslar
        </Link>
        <Link href="#hakkimizda" className="hover:text-white transition-colors duration-200">
          Hakkımızda
        </Link>
      </nav>

      <Tooltip>
        <TooltipTrigger asChild>
          <motion.a 
            href="https://whop.com/stoid-evolution" target="_blank" rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 border border-white/20 rounded-md px-4 py-2 text-sm font-semibold hover:bg-white/5 hover:border-white/40 transition-colors duration-200 cursor-pointer"
          >
            Giriş yapmak <UserCircle2 className="w-[18px] h-[18px]" />
          </motion.a>
        </TooltipTrigger>
        <TooltipContent>
          <p>Hesabınıza giriş yapın</p>
        </TooltipContent>
      </Tooltip>
    </motion.header>
  );
}
