import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { works } from "@/lib/data";
import SectionTitle from "./SectionTitle";
import MotionWrapper from "./MotionWrapper";

export default function WorksSection() {
  return (
    <section className="py-24 md:py-36 px-6 md:px-10 bg-[#F7F3EA]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <SectionTitle en="Works" ja="施工実績" />
          <MotionWrapper variant="fadeIn">
            <Link
              href="/jisseki"
              className="inline-flex items-center gap-2 text-xs tracking-[0.2em] text-[#8A6A43] border-b border-[#8A6A43] pb-0.5 hover:gap-3 transition-all duration-300 group self-end"
            >
              <span>すべての実績を見る</span>
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </MotionWrapper>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {works.map((work, i) => (
            <MotionWrapper key={i} variant="fadeUp" delay={i * 0.12}>
              <article className="group cursor-pointer">
                <div className="overflow-hidden aspect-[4/3] mb-5">
                  <img
                    src={work.image}
                    alt={work.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="flex gap-2 flex-wrap mb-3">
                  {work.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 bg-white text-[#8A6A43] border border-[#E5DED2]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3
                  className="text-base font-medium text-[#2D2A26] tracking-wide mb-2"
                  style={{ fontFamily: "'Noto Serif JP', serif" }}
                >
                  {work.title}
                </h3>
                <p className="text-xs text-[#6B6259] leading-[1.9]">
                  {work.description}
                </p>
              </article>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
