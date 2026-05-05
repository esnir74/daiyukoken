import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { columns } from "@/lib/data";
import SectionTitle from "./SectionTitle";
import MotionWrapper from "./MotionWrapper";

export default function BlogSection() {
  return (
    <section className="py-24 md:py-36 px-6 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <SectionTitle en="Column" ja="コラム" />
          <MotionWrapper variant="fadeIn">
            <Link
              href="/column"
              className="inline-flex items-center gap-2 text-xs tracking-[0.2em] text-[#8A6A43] border-b border-[#8A6A43] pb-0.5 hover:gap-3 transition-all duration-300 group self-end"
            >
              <span>すべてのコラム</span>
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </MotionWrapper>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {columns.map((col, i) => (
            <MotionWrapper key={i} variant="fadeUp" delay={i * 0.12}>
              <Link href={col.slug} className="group block">
                <div className="overflow-hidden aspect-[16/9] mb-4">
                  <img
                    src={col.image}
                    alt={col.title}
                    className="w-full h-full object-cover group-hover:brightness-110 transition-all duration-500"
                  />
                </div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs text-[#6B6259] tabular-nums">{col.date}</span>
                  <span className="text-xs text-[#8A6A43]">{col.category}</span>
                </div>
                <h3
                  className="text-sm font-medium text-[#2D2A26] leading-relaxed tracking-wide group-hover:text-[#8A6A43] transition-colors"
                  style={{ fontFamily: "'Noto Serif JP', serif" }}
                >
                  {col.title}
                </h3>
              </Link>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
