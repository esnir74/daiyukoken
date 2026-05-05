import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { works } from "@/lib/data";
import MotionWrapper from "@/components/MotionWrapper";

export const metadata = {
  title: "施工実績 | 大優幸建株式会社",
};

export default function JissekiPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero en="Works" ja="施工実績" image="/images/22799574_s.jpg" />

        <section className="py-24 px-6 md:px-10 bg-[#FAF8F3]">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {works.map((work, i) => (
                <MotionWrapper key={i} variant="fadeUp" delay={i * 0.12}>
                  <article className="group">
                    <div className="overflow-hidden aspect-[4/3] mb-5">
                      <img
                        src={work.image}
                        alt={work.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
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
                    <h2
                      className="text-base font-medium text-[#2D2A26] tracking-wide mb-2"
                      style={{ fontFamily: "'Noto Serif JP', serif" }}
                    >
                      {work.title}
                    </h2>
                    <p className="text-xs text-[#6B6259] leading-relaxed">{work.description}</p>
                  </article>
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
