import { clinic } from "@/models/clinic";
import Logo from "@/views/ui/Logo";

export default function Footer() {
  const cols = [
    { title: "VISIT", lines: clinic.address },
    { title: "HOURS", lines: clinic.hours },
    { title: "CONTACT", lines: [clinic.phone, clinic.email] },
  ];
  return (
    <footer className="relative z-[2] bg-ink px-[max(6vw,20px)] pt-[clamp(60px,8vw,100px)] pb-9 text-[#f3eee5]">
      <div className="mx-auto grid max-w-[1180px] grid-cols-2 gap-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <Logo light className="mb-8 text-[#f3eee5]" />
          <h2 className="mb-[22px] text-[clamp(34px,4vw,52px)]">
            Ready when <em className="text-gold-light italic">you are.</em>
          </h2>
          <a href="#book" className="btn bg-[#f3eee5] text-ink">Book a visit</a>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="mb-3.5 font-sans text-[13px] tracking-[0.08em] text-gold-light">{c.title}</h3>
            <p className="text-[15px] leading-[1.8] text-[#b9bcb7]">
              {c.lines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </p>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-[60px] flex max-w-[1180px] flex-wrap justify-between gap-4 border-t border-white/10 pt-6 text-[13px] text-[#8f938e]">
        <span>Sample address and contact details · Concept site for a fictional clinic</span>
        <span>Designed and built by DEVORA</span>
      </div>
    </footer>
  );
}
