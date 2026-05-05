"use client";

import { motion } from "framer-motion";

interface PageHeroProps {
  en: string;
  ja: string;
  image: string;
}

export default function PageHero({ en, ja, image }: PageHeroProps) {
  return (
    <section className="relative h-64 md:h-80 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <img src={image} alt={ja} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#1E1E1B]/60" />
      </motion.div>
      <div className="relative z-10 h-full flex flex-col justify-end px-8 md:px-16 pb-10 max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-xs tracking-[0.4em] uppercase text-[#9B7A4E] mb-2"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {en}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="text-3xl md:text-4xl font-light text-white tracking-widest"
          style={{ fontFamily: "'Noto Serif JP', serif" }}
        >
          {ja}
        </motion.h1>
      </div>
    </section>
  );
}
