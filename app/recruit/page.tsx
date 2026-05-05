import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import MotionWrapper from "@/components/MotionWrapper";
import Link from "next/link";

export const metadata = {
  title: "採用情報 | 大優幸建株式会社",
};

export default function RecruitPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero en="Recruit" ja="採用情報" image="/images/34318907_m.jpg" />

        <section className="py-24 px-6 md:px-10 bg-[#FAF8F3]">
          <div className="max-w-3xl mx-auto">
            <MotionWrapper variant="fadeUp">
              <p className="text-sm text-[#6B6259] leading-loose mb-12">
                大優幸建株式会社では、大工・リフォーム職人を積極採用しています。
                経験者はもちろん、未経験でも意欲のある方を歓迎します。
              </p>

              <div className="bg-white border border-[#E5DED2] p-10 mb-8">
                <h2
                  className="text-lg font-medium text-[#2D2A26] mb-6 tracking-wide"
                  style={{ fontFamily: "'Noto Serif JP', serif" }}
                >
                  大工・リフォーム職人
                </h2>
                <dl className="divide-y divide-[#E5DED2] space-y-0">
                  {[
                    { label: "雇用形態", value: "正社員・契約社員" },
                    { label: "勤務地", value: "大阪府高槻市および周辺エリア" },
                    { label: "給与", value: "経験・スキルにより応相談" },
                    { label: "勤務時間", value: "8:00〜17:00（現場による）" },
                    { label: "休日", value: "日曜・祝日（現場スケジュールによる）" },
                    { label: "応募資格", value: "経験者優遇・未経験者歓迎" },
                  ].map((row) => (
                    <div key={row.label} className="grid grid-cols-3 py-4 gap-4">
                      <dt className="text-xs text-[#6B6259]">{row.label}</dt>
                      <dd className="col-span-2 text-sm text-[#2D2A26] font-light">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <Link
                href="/contact"
                className="block w-full text-center py-4 bg-[#8A6A43] text-white text-xs tracking-[0.2em] hover:bg-[#9B7A4E] transition-colors"
              >
                採用についてお問い合わせ
              </Link>
            </MotionWrapper>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
