'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { FcGoogle } from 'react-icons/fc';

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#050505] flex flex-col justify-center items-center relative overflow-hidden px-6">
      
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.02] rounded-full blur-[100px] pointer-events-none" />

      {/* Back to Home */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute top-8 left-8 md:top-12 md:left-12 z-20"
      >
        <Link href="/" className="flex items-center gap-2 text-[#a3a3a3] hover:text-white transition-colors text-sm font-medium">
          <ArrowLeft className="w-4 h-4" />
          Ana Sayfaya Dön
        </Link>
      </motion.div>

      {/* Login Container */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 md:p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] relative z-10 flex flex-col items-center"
      >
        <div className="w-12 h-12 bg-white flex items-center justify-center rounded-xl mb-8">
          <svg 
            viewBox="0 0 24 24" 
            fill="black" 
            className="w-6 h-6"
            aria-hidden="true"
          >
            <path fillRule="evenodd" d="M16 20v2H8v-2h8zm-1.332-15.576l-3.3-3.3L9.247 3.245l1.6 1.599-2.083 4.168-3.266-.817A5.996 5.996 0 005.14 11.5c.346 3.12 2.658 5.617 5.66 6.183l1.866.353v.464h2.668v-1.258l-.624-1.249.208-.415c1.472-.942 2.508-2.529 2.766-4.32l.063-.56-2.18-.871 1.76-2.639c.28-.42.41-.931.353-1.442a2.983 2.983 0 00-3.08-2.624L14.668 4.424z" clipRule="evenodd" />
          </svg>
        </div>

        <h1 className="text-2xl md:text-3xl font-semibold text-white mb-2 text-center tracking-tight">Tekrar Hoşgeldiniz</h1>
        <p className="text-[#a3a3a3] text-sm md:text-base text-center mb-10">Hesabınıza devam etmek için giriş yapın.</p>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-100 text-black py-3.5 px-6 rounded-xl font-medium transition-colors shadow-sm"
        >
          <FcGoogle className="w-5 h-5" />
          <span>Google ile Giriş Yap</span>
        </motion.button>

        <div className="w-full flex items-center gap-4 my-8">
          <div className="flex-1 h-[1px] bg-white/10"></div>
          <span className="text-[#666] text-xs font-medium uppercase tracking-widest">veya</span>
          <div className="flex-1 h-[1px] bg-white/10"></div>
        </div>

        <form className="w-full flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-[#a3a3a3]">E-posta Adresi</label>
            <input 
              type="email" 
              placeholder="E-postanızı girin"
              className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-[#555] focus:outline-none focus:border-white/30 transition-colors"
            />
          </div>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-[#222] hover:bg-[#333] border border-white/5 text-white py-3.5 px-6 rounded-xl font-medium transition-colors mt-2"
          >
            Devam Et
          </motion.button>
        </form>
      </motion.div>

      {/* Decorative Blur Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] aspect-square bg-[#0a0a0a] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] aspect-square bg-[#0a0a0a] rounded-full blur-[120px] pointer-events-none" />

    </main>
  );
}
