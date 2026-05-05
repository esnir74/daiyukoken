import Link from "next/link";
import { services } from "@/lib/data";
import MotionWrapper from "./MotionWrapper";

export default function ServiceSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Full-bleed image */}
      <div className="relative h-[480px] md:h-[560px]">
        <img
          src="/images/3727372_s.jpg"
          alt="施工イメージ"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1E1E1B]/65" />

        <div className="absolute inset-0 flex items-center px-8 md:px-16 max-w-7xl mx-auto">
          <div className="w-full">
            <MotionWrapper variant="fadeUp">
              <p
                className="text-xs tracking-[0.35em] uppercase text-[#9B7A4E] mb-4"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Service
              </p>
              <h2
                className="text-3xl md:text-5xl font-light text-white leading-tight tracking-wide mb-10"
                style={{ fontFamily: "'Noto Serif JP', serif" }}
              >
                暮らしのあらゆる
                <br />
                工事に対応します。
              </h2>
            </MotionWrapper>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
              {services.map((s, i) => (
                <MotionWrapper key={i} variant="fadeUp" delay={0.1 + i * 0.1}>
                  <div className="border-l border-[#8A6A43]/60 pl-5">
                    <p
                      className="text-sm font-medium text-white tracking-wide"
                      style={{ fontFamily: "'Noto Serif JP', serif" }}
                    >
                      {s.title}
                    </p>
                    <p className="mt-1 text-xs text-white/50">{s.description}</p>
                  </div>
                </MotionWrapper>
              ))}
            </div>

            <MotionWrapper variant="fadeUp" delay={0.4}>
              <Link
                href="/work"
                className="mt-10 inline-flex items-center gap-3 text-xs tracking-[0.2em] text-white border border-white/40 px-6 py-3 hover:bg-white/10 transition-colors duration-300"
              >
                業務案内を詳しく見る
              </Link>
            </MotionWrapper>
          </div>
        </div>
      </div>
    </section>
  );
}
