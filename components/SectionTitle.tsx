import MotionWrapper from "./MotionWrapper";

interface SectionTitleProps {
  en: string;
  ja: string;
  align?: "left" | "center";
}

export default function SectionTitle({
  en,
  ja,
  align = "left",
}: SectionTitleProps) {
  const alignClass = align === "center" ? "items-center text-center" : "items-start";

  return (
    <MotionWrapper variant="fadeUp">
      <div className={`flex flex-col ${alignClass}`}>
        <p
          className="text-xs tracking-[0.35em] uppercase text-[#9B7A4E] mb-3"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {en}
        </p>
        <h2
          className="text-3xl md:text-4xl font-light text-[#2D2A26] leading-tight tracking-wide"
          style={{ fontFamily: "'Noto Serif JP', serif" }}
        >
          {ja}
        </h2>
        <div
          className={`mt-5 h-px w-12 bg-[#8A6A43] ${align === "center" ? "mx-auto" : ""}`}
        />
      </div>
    </MotionWrapper>
  );
}
