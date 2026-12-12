import { Eye, Heart, Lines } from "@/views/ui/Icons";

const values = [
  { icon: <Eye />, title: "See it first", text: "Every plan is shown in 3D before we begin." },
  { icon: <Lines />, title: "Clear prices", text: "A written plan and price before any treatment." },
  { icon: <Heart />, title: "Gentle by design", text: "Calm rooms, quiet tools and no rush." },
];

export default function About() {
  return (
    <section id="about" className="relative z-[2] flex min-h-svh items-end px-[max(6vw,20px)] pt-[56svh] pb-[clamp(90px,11vw,150px)] md:items-center md:pt-[clamp(90px,11vw,150px)]">
      <div className="mx-auto w-full max-w-[1180px]">
        <div className="ms-auto max-w-[540px] rounded-[28px] bg-bg/90 md:bg-transparent">
          <span className="eyebrow">ABOUT THE STUDIO</span>
          <h2 className="mb-[18px] text-[clamp(36px,4.4vw,58px)]">
            Dentistry, <em className="text-gold italic">without the fear.</em>
          </h2>
          <p className="mb-[34px] text-lg text-ink/80">
            Nova is a small studio built around one idea: when you understand your treatment, it stops being frightening.
          </p>
          <div className="border-t border-line">
            {values.map((v) => (
              <div key={v.title} className="grid grid-cols-[44px_1fr] gap-x-4 gap-y-0.5 border-b border-line py-[18px]">
                {v.icon}
                <b className="font-display text-[22px] leading-tight font-semibold">{v.title}</b>
                <span className="text-[15px] text-mute">{v.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
