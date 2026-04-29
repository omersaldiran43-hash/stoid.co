'use client';

import { motion } from 'motion/react';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "Başlamak için paraya ihtiyacım var mı?",
    answer: "Hayır, başlamak için sıfır sermaye ile temel araçları kullanarak ilerleyebilirsiniz. Eğitimlerimizde ücretsiz alternatiflere de yer veriyoruz."
  },
  {
    question: "Düzenleme yapmayı bilmem gerekiyor mu?",
    answer: "Kesinlikle hayır. Adım adım eğitimlerimiz sayesinde sıfırdan ileri seviyeye kadar tüm kurgu tekniklerini öğreneceksiniz."
  },
  {
    question: "Yaşımın bir önemi var mı?",
    answer: "Yaş sadece bir sayıdır. Topluluğumuzda 13 yaşından 60 yaşına kadar her yaş grubundan içerik üreticisi bulunmaktadır."
  }
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full py-24 px-6 flex flex-col items-center" id="faq">
      <div className="w-full max-w-4xl flex flex-col items-center">
        <motion.h3 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[#888] tracking-wider text-sm font-medium mb-4"
        >
          Hâlâ emin değil misiniz?
        </motion.h3>
        
        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-16 text-center leading-tight"
        >
          Sıkça Sorulan Sorular<br />Sorular
        </motion.h2>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="w-full bg-[#111] rounded-2xl border border-white/5 p-2"
        >
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border-b border-white/5 last:border-b-0`}
            >
              <button 
                onClick={() => toggleFaq(index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className="text-lg md:text-xl font-bold text-white">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                />
              </button>
              <div 
                className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-40 opacity-100 pb-6 px-6' : 'max-h-0 opacity-0'}`}
              >
                <p className="text-gray-400 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
