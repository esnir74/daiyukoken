import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { columns } from "@/lib/data";
import MotionWrapper from "@/components/MotionWrapper";
import Link from "next/link";

export const metadata = {
  title: "コラム | 大優幸建株式会社",
};

export default function ColumnPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero en="Column" ja="コラム" image="/images/3727372_s.jpg" />

        <section className="py-24 px-6 md:px-10 bg-[#FAF8F3]">
          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">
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
                    <span className="text-xs text-[#6B6259]">{col.date}</span>
                    <span className="text-xs text-[#8A6A43]">{col.category}</span>
                  </div>
                  <h2
                    className="text-sm font-medium text-[#2D2A26] leading-relaxed tracking-wide group-hover:text-[#8A6A43] transition-colors"
                    style={{ fontFamily: "'Noto Serif JP', serif" }}
                  >
                    {col.title}
                  </h2>
                </Link>
              </MotionWrapper>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
