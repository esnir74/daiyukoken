"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "About", href: "/information" },
  { label: "Works", href: "/jisseki" },
  { label: "Service", href: "/work" },
  { label: "Column", href: "/column" },
  { label: "Recruit", href: "/recruit" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
    }
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none">
            <span
              className="text-xs tracking-[0.25em] uppercase text-[#8A6A43]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Daiyu Koken
            </span>
            <span
              className={`text-base font-medium tracking-wider transition-colors duration-300 ${
                scrolled ? "text-[#2D2A26]" : "text-white"
              }`}
              style={{ fontFamily: "'Noto Serif JP', serif" }}
            >
              大優幸建
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs tracking-[0.2em] uppercase transition-colors duration-300 hover:text-[#8A6A43] ${
                  scrolled ? "text-[#6B6259]" : "text-white/80"
                }`}
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/contact"
              className="px-5 py-2 text-xs tracking-[0.15em] border border-[#8A6A43] text-[#8A6A43] hover:bg-[#8A6A43] hover:text-white transition-all duration-300"
            >
              お問い合わせ
            </Link>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden p-1 transition-colors ${
              scrolled ? "text-[#2D2A26]" : "text-white"
            }`}
            aria-label="メニューを開く"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#1E1E1B] flex flex-col pt-24 px-8"
          >
            <nav className="flex flex-col gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block"
                  >
                    <p
                      className="text-xs tracking-[0.3em] uppercase text-[#8A6A43] mb-1"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {link.label}
                    </p>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-12 border-t border-white/10 pt-8">
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="block w-full text-center py-4 border border-[#8A6A43] text-[#8A6A43] text-sm tracking-widest"
              >
                お問い合わせ
              </Link>
              <p className="mt-6 text-center text-white/40 text-sm tracking-wider">
                072-629-0286
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
