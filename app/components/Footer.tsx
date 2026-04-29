import { SiDiscord } from 'react-icons/si';

export function Footer() {
  return (
    <footer className="w-full bg-[#050505] border-t border-white/5 py-12 px-6 flex flex-col items-center">
      <div className="w-full max-w-7xl flex flex-col gap-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="text-gray-400 font-medium text-lg">
            <span className="text-white font-bold">2026 Stoıd,</span> Tüm hakları saklıdır.
          </div>
          <div className="flex items-center gap-4 text-gray-400 font-medium">
            <a href="#" className="hover:text-white transition-colors">Hizmet Şartları</a>
            <span className="text-gray-600">|</span>
            <a href="#" className="hover:text-white transition-colors">Gizlilik Politikası</a>
          </div>
        </div>

        <div className="text-gray-500 text-sm max-w-3xl leading-relaxed">
          Bu kurs kapsamında öğretilen her şey yalnızca eğitim amaçlıdır, uygulamayı ve çalışmaları yapmak her öğrencinin sorumluluğundadır. Ekibimiz herhangi bir finansal başarıyı garanti etmez.
        </div>

      </div>
    </footer>
  );
}
