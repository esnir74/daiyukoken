import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { news } from "@/lib/data";
import MotionWrapper from "./MotionWrapper";

export default function NewsSection() {
  return (
    <section className="bg-white py-14 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <p
            className="text-xs tracking-[0.35em] uppercase text-[#8A6A43]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            News
          </p>
          <Link
            href="/blog"
            className="flex items-center gap-1 text-xs tracking-[0.2em] text-[#6B6259] hover:text-[#8A6A43] transition-colors group"
          >
            <span>view more</span>
            <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="divide-y divide-[#E5DED2]">
          {news.map((item, i) => (
            <MotionWrapper key={i} variant="fadeUp" delay={i * 0.1}>
              <Link
                href={item.slug}
                className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 py-5 group"
              >
                <div className="flex items-center gap-4 shrink-0">
                  <span className="text-xs text-[#6B6259] tabular-nums">{item.date}</span>
                  <span className="text-xs px-2 py-0.5 border border-[#E5DED2] text-[#8A6A43]">
                    {item.category}
                  </span>
                </div>
                <p className="text-sm text-[#2D2A26] group-hover:translate-x-1 transition-transform duration-300">
                  {item.title}
                </p>
              </Link>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
