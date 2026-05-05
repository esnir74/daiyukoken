import Link from "next/link";

const footerNav = [
  { label: "業務案内", href: "/work" },
  { label: "施工実績", href: "/jisseki" },
  { label: "コラム", href: "/column" },
  { label: "採用情報", href: "/recruit" },
  { label: "会社概要", href: "/information" },
  { label: "お問い合わせ", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1E1E1B] px-6 md:px-10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 pb-12 border-b border-white/10">
          {/* Brand */}
          <div>
            <p
              className="text-xs tracking-[0.25em] uppercase text-[#9B7A4E] mb-1"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Daiyu Koken
            </p>
            <p
              className="text-xl font-light text-[#FAF8F3] tracking-widest"
              style={{ fontFamily: "'Noto Serif JP', serif" }}
            >
              大優幸建株式会社
            </p>
            <p className="mt-4 text-xs text-white/40 leading-relaxed font-light">
              大阪府高槻市を拠点に、水回りリフォーム・
              <br />
              内装リフォーム・大工工事を手がけています。
            </p>
            <p className="mt-4 text-xs text-white/40">
              〒569-XXXX 大阪府高槻市寿町2丁目1-28
            </p>
            <a
              href="tel:072-629-0286"
              className="mt-1 block text-xs text-[#9B7A4E] hover:text-[#8A6A43] transition-colors"
            >
              TEL: 072-629-0286
            </a>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <p
              className="text-xs tracking-[0.3em] uppercase text-white/30 mb-5"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Site Map
            </p>
            <nav className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4">
              {footerNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-xs text-white/50 hover:text-[#9B7A4E] transition-colors tracking-wide"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/25 tracking-wider">
            © 2024 大優幸建株式会社. All Rights Reserved.
          </p>
          <p
            className="text-xs text-white/20 tracking-[0.2em]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Takatsuki · Osaka · Japan
          </p>
        </div>
      </div>
    </footer>
  );
}
