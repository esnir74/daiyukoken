import { company } from "@/lib/data";
import SectionTitle from "./SectionTitle";
import MotionWrapper from "./MotionWrapper";

export default function CompanySection() {
  const rows = [
    { label: "会社名", value: company.name },
    { label: "所在地", value: company.address },
    { label: "電話番号", value: company.tel },
    { label: "営業時間", value: company.hours },
    { label: "代表者", value: company.representative },
    { label: "事業内容", value: company.business.join("、") },
  ];

  return (
    <section className="py-24 md:py-36 px-6 md:px-10 bg-[#1E1E1B]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-start">
        {/* Info */}
        <div>
          <MotionWrapper variant="fadeUp">
            <p
              className="text-xs tracking-[0.35em] uppercase text-[#9B7A4E] mb-3"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Company
            </p>
            <h2
              className="text-3xl md:text-4xl font-light text-white leading-tight tracking-wide mb-2"
              style={{ fontFamily: "'Noto Serif JP', serif" }}
            >
              会社概要
            </h2>
            <div className="mt-5 h-px w-12 bg-[#8A6A43]" />
          </MotionWrapper>

          <MotionWrapper variant="fadeUp" delay={0.2}>
            <dl className="mt-10 space-y-5">
              {rows.map((row) => (
                <div key={row.label} className="flex gap-6 border-b border-white/10 pb-5">
                  <dt className="text-xs text-white/40 w-20 shrink-0 pt-0.5">{row.label}</dt>
                  <dd className="text-sm text-white/80 leading-relaxed font-light">{row.value}</dd>
                </div>
              ))}
            </dl>
          </MotionWrapper>
        </div>

        {/* Image / Map placeholder */}
        <MotionWrapper variant="slideRight" delay={0.15}>
          <div className="relative aspect-square overflow-hidden">
            <img
              src="/images/22875445_s.jpg"
              alt="大優幸建 外観"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E1B]/60 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <p
                className="text-white/50 text-xs tracking-[0.3em] uppercase"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Takatsuki, Osaka
              </p>
              <p className="text-white text-base mt-1" style={{ fontFamily: "'Noto Serif JP', serif" }}>
                大阪府高槻市
              </p>
            </div>
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}
