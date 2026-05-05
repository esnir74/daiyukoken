import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import MotionWrapper from "@/components/MotionWrapper";

export const metadata = {
  title: "お問い合わせ | 大優幸建株式会社",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <PageHero en="Contact" ja="お問い合わせ" image="/images/23558644_s.jpg" />

        <section className="py-24 px-6 md:px-10 bg-[#FAF8F3]">
          <div className="max-w-2xl mx-auto">
            <MotionWrapper variant="fadeUp">
              <p className="text-sm text-[#6B6259] leading-loose mb-12">
                リフォームのご相談・お見積もり依頼など、お気軽にお問い合わせください。
                通常2営業日以内にご返信いたします。
              </p>

              <form className="space-y-6">
                {[
                  { label: "お名前", type: "text", placeholder: "山田 太郎", required: true },
                  { label: "メールアドレス", type: "email", placeholder: "example@mail.com", required: true },
                  { label: "電話番号", type: "tel", placeholder: "072-000-0000", required: false },
                ].map((field) => (
                  <div key={field.label}>
                    <label className="block text-xs text-[#6B6259] mb-2 tracking-wide">
                      {field.label}
                      {field.required && (
                        <span className="text-[#8A6A43] ml-1">*</span>
                      )}
                    </label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      required={field.required}
                      className="w-full px-4 py-3 bg-white border border-[#E5DED2] text-sm text-[#2D2A26] placeholder:text-[#6B6259]/40 focus:outline-none focus:border-[#8A6A43] transition-colors"
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-xs text-[#6B6259] mb-2 tracking-wide">
                    お問い合わせ内容 <span className="text-[#8A6A43]">*</span>
                  </label>
                  <textarea
                    rows={6}
                    placeholder="リフォームのご相談内容をご記入ください"
                    required
                    className="w-full px-4 py-3 bg-white border border-[#E5DED2] text-sm text-[#2D2A26] placeholder:text-[#6B6259]/40 focus:outline-none focus:border-[#8A6A43] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#8A6A43] text-white text-xs tracking-[0.2em] hover:bg-[#9B7A4E] transition-colors duration-300"
                >
                  送信する
                </button>
              </form>

              <div className="mt-12 pt-8 border-t border-[#E5DED2] text-center">
                <p className="text-xs text-[#6B6259] mb-1">お電話でのお問い合わせ</p>
                <a href="tel:072-629-0286" className="text-xl text-[#2D2A26] tracking-widest">
                  072-629-0286
                </a>
                <p className="mt-1 text-xs text-[#6B6259]">
                  受付：8:00〜18:00（土日祝もご相談可）
                </p>
              </div>
            </MotionWrapper>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
