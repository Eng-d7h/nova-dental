import type { ReactNode } from "react";

type Props = { eyebrow: string; title: ReactNode; text?: string; dark?: boolean };

/** Eyebrow, serif title with an italic accent, and an optional line of text on the right. */
export default function SectionHead({ eyebrow, title, text, dark }: Props) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className={`text-[clamp(36px,4.4vw,58px)] [&_em]:text-gold [&_em]:italic ${dark ? "text-[#f3eee5]" : ""}`}>{title}</h2>
      </div>
      {text && <p className={`max-w-[36ch] ${dark ? "text-[#a9aca7]" : "text-mute"}`}>{text}</p>}
    </div>
  );
}
