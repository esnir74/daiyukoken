"use client";

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import MotionWrapper from "./MotionWrapper";

export default function CtaSection() {
  return (
    <section className="py-28 md:py-40 px-6 md:px-10 bg-[#F7F3EA]">
      <div className="max-w-3xl mx-auto text-center">
        <MotionWrapper variant="fadeUp">
          <p
            className="text-xs tracking-[0.35em] uppercase text-[#9B7A4E] mb-5"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Contact
          </p>
          <h2
            className="text-3xl md:text-5xl font-light text-[#2D2A26] leading-tight tracking-wide"
            style={{ fontFamily: "'Noto Serif JP', serif" }}
          >
            お気軽に
            <br />
            ご相談ください。
          </h2>
          <div className="mt-5 h-px w-12 bg-[#8A6A43] mx-auto" />
          <p className="mt-8 text-sm text-[#6B6259] leading-loose font-light">
            水回りのトラブル、リフォームのご相談、新築大工工事のお見積もりなど、
            <br className="hidden md:block" />
            お気軽にお問い合わせください。無料でご相談をお受けしています。
          </p>
        </MotionWrapper>

        <MotionWrapper variant="fadeUp" delay={0.2}>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="group flex items-center gap-3 px-10 py-4 bg-[#8A6A43] text-white text-xs tracking-[0.2em] hover:bg-[#9B7A4E] transition-colors duration-300"
            >
              <span>お問い合わせフォーム</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <a
              href="tel:072-629-0286"
              className="flex items-center gap-3 px-10 py-4 border border-[#8A6A43] text-[#8A6A43] text-xs tracking-[0.2em] hover:bg-[#8A6A43] hover:text-white transition-all duration-300"
            >
              <Phone size={13} />
              <span>072-629-0286</span>
            </a>
          </div>
          <p className="mt-5 text-xs text-[#6B6259]">
            受付時間：8:00〜18:00（土日祝もご相談可）
          </p>
        </MotionWrapper>
      </div>
    </section>
  );
}
