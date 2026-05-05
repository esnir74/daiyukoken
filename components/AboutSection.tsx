import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionTitle from "./SectionTitle";
import MotionWrapper from "./MotionWrapper";

export default function AboutSection() {
  return (
    <section className="py-24 md:py-36 px-6 md:px-10 bg-[#FAF8F3]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center">
        {/* Text */}
        <div className="order-2 md:order-1">
          <SectionTitle en="About us" ja={"住まいに、\n誠実に向き合う。"} />
          <MotionWrapper variant="fadeUp" delay={0.2}>
            <p className="mt-8 text-sm text-[#6B6259] leading-[2.2] font-light">
              大優幸建株式会社は、大阪府高槻市を拠点に水回りリフォーム・内装リフォーム・大工工事を手がける工事会社です。
            </p>
            <p className="mt-4 text-sm text-[#6B6259] leading-[2.2] font-light">
              下請けに流さず、自社の職人が責任を持って施工することにこだわっています。お客様との対話を大切にしながら、暮らしやすさと耐久性を兼ね備えた空間をご提案します。
            </p>
            <Link
              href="/information"
              className="mt-8 inline-flex items-center gap-2 text-xs tracking-[0.2em] text-[#8A6A43] border-b border-[#8A6A43] pb-0.5 hover:gap-3 transition-all duration-300 group"
            >
              <span>会社概要を見る</span>
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </MotionWrapper>
        </div>

        {/* Image */}
        <MotionWrapper variant="slideRight" delay={0.1} className="order-1 md:order-2">
          <div className="relative overflow-hidden aspect-[4/5]">
            <img
              src="/images/34203534_s.jpg"
              alt="職人による丁寧な施工"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#8A6A43]/5" />
            {/* Accent line */}
            <div className="absolute -bottom-3 -right-3 w-24 h-24 border border-[#8A6A43]/30" />
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}
