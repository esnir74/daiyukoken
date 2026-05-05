import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { company } from "@/lib/data";
import MotionWrapper from "@/components/MotionWrapper";

export const metadata = {
  title: "会社概要 | 大優幸建株式会社",
};

export default function InformationPage() {
  const rows = [
    { label: "会社名", value: company.name },
    { label: "所在地", value: company.address },
    { label: "電話番号", value: company.tel },
    { label: "営業時間", value: company.hours },
    { label: "代表者", value: company.representative },
    { label: "事業内容", value: company.business.join("、") },
  ];

  return (
    <>
      <Header />
      <main>
        <PageHero en="Company" ja="会社概要" image="/images/34203534_s.jpg" />

        <section className="py-24 px-6 md:px-10 bg-[#FAF8F3]">
          <div className="max-w-3xl mx-auto">
            <MotionWrapper variant="fadeUp">
              <dl className="divide-y divide-[#E5DED2]">
                {rows.map((row) => (
                  <div key={row.label} className="grid grid-cols-3 py-6 gap-6">
                    <dt className="text-xs text-[#6B6259]">{row.label}</dt>
                    <dd className="col-span-2 text-sm text-[#2D2A26] font-light leading-relaxed">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </MotionWrapper>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
