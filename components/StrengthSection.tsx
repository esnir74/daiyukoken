import { strengths } from "@/lib/data";
import SectionTitle from "./SectionTitle";
import MotionWrapper from "./MotionWrapper";

export default function StrengthSection() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionTitle en="Our Strength" ja="選ばれる理由" align="center" />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5DED2]">
          {strengths.map((item, i) => (
            <MotionWrapper key={i} variant="fadeUp" delay={i * 0.1}>
              <div className="bg-white p-8 md:p-10 h-full hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                <p
                  className="text-3xl font-light text-[#E5DED2]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {item.number}
                </p>
                <h3
                  className="mt-4 text-base font-medium text-[#2D2A26] tracking-wide"
                  style={{ fontFamily: "'Noto Serif JP', serif" }}
                >
                  {item.title}
                </h3>
                <p className="mt-3 text-xs text-[#6B6259] leading-[2]">
                  {item.description}
                </p>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
