"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden">
      {/* Background image with zoom */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src="/images/24462706_s.jpg"
          alt="大優幸建施工事例"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
      </motion.div>

      {/* Text */}
      <div className="relative z-10 h-full flex flex-col justify-end pb-24 px-8 md:px-16 max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs tracking-[0.4em] uppercase text-white/60 mb-5"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Since 2010 — Takatsuki, Osaka
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-6xl lg:text-7xl font-light text-white leading-tight tracking-wide mb-6"
          style={{ fontFamily: "'Noto Serif JP', serif" }}
        >
          住まいを、
          <br />
          丁寧に整える。
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-sm md:text-base text-white/70 font-light leading-loose max-w-md"
          style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
        >
          水回りから内装まで。地域の暮らしに寄り添い、
          <br className="hidden md:block" />
          確かな技術で住まいを整えます。
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-10 flex gap-4"
        >
          <a
            href="/jisseki"
            className="px-7 py-3 bg-[#8A6A43] text-white text-xs tracking-[0.2em] hover:bg-[#9B7A4E] transition-colors duration-300"
          >
            施工実績を見る
          </a>
          <a
            href="/contact"
            className="px-7 py-3 border border-white/60 text-white text-xs tracking-[0.2em] hover:border-white hover:bg-white/10 transition-all duration-300"
          >
            お問い合わせ
          </a>
        </motion.div>
      </div>

      {/* Scroll down indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 right-8 md:right-16 flex flex-col items-center gap-2 z-10"
      >
        <p
          className="text-white/50 text-xs tracking-[0.3em] uppercase"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Scroll
        </p>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={16} className="text-white/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
