import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { services } from "@/lib/data";
import MotionWrapper from "@/components/MotionWrapper";

export const metadata = {
  title: "業務案内 | 大優幸建株式会社",
};

export default function WorkPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero en="Service" ja="業務案内" image="/images/3727372_s.jpg" />

        <section className="py-24 px-6 md:px-10 bg-[#FAF8F3]">
          <div className="max-w-5xl mx-auto">
            <MotionWrapper variant="fadeUp">
              <p className="text-sm text-[#6B6259] leading-loose mb-14 max-w-2xl">
                大優幸建株式会社は、高槻市・摂津北部を中心に水回りリフォーム・内装リフォーム・大工工事を手がけています。下請けに流さず、自社の職人が責任を持って施工します。
              </p>
            </MotionWrapper>

            <div className="grid md:grid-cols-2 gap-8">
              {services.map((s, i) => (
                <MotionWrapper key={i} variant="fadeUp" delay={i * 0.1}>
                  <div className="bg-white p-10 border border-[#E5DED2] hover:shadow-md transition-shadow duration-300">
                    <p
                      className="text-xs tracking-[0.3em] uppercase text-[#9B7A4E] mb-4"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h2
                      className="text-xl font-medium text-[#2D2A26] tracking-wide mb-3"
                      style={{ fontFamily: "'Noto Serif JP', serif" }}
                    >
                      {s.title}
                    </h2>
                    <p className="text-xs text-[#6B6259] leading-relaxed">{s.description}</p>
                  </div>
                </MotionWrapper>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
