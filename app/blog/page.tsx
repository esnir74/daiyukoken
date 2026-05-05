import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { news } from "@/lib/data";
import MotionWrapper from "@/components/MotionWrapper";
import Link from "next/link";

export const metadata = {
  title: "お知らせ | 大優幸建株式会社",
};

export default function BlogPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero en="News" ja="お知らせ" image="/images/22875445_s.jpg" />

        <section className="py-24 px-6 md:px-10 bg-[#FAF8F3]">
          <div className="max-w-3xl mx-auto">
            <div className="divide-y divide-[#E5DED2]">
              {news.map((item, i) => (
                <MotionWrapper key={i} variant="fadeUp" delay={i * 0.1}>
                  <Link href={item.slug} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 py-6 group">
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="text-xs text-[#6B6259]">{item.date}</span>
                      <span className="text-xs px-2 py-0.5 border border-[#E5DED2] text-[#8A6A43]">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-sm text-[#2D2A26] group-hover:text-[#8A6A43] transition-colors">
                      {item.title}
                    </p>
                  </Link>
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
