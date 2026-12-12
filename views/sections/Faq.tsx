import { faq } from "@/models/faq";
import { Plus } from "@/views/ui/Icons";
import SectionHead from "@/views/ui/SectionHead";

export default function Faq() {
  return (
    <section id="faq" className="relative z-[2] bg-bg px-[max(6vw,20px)] py-[clamp(90px,11vw,150px)]">
      <div className="mx-auto max-w-[1180px]">
        <SectionHead eyebrow="QUESTIONS" title={<>Good to <em>know.</em></>} />
        <div className="max-w-[860px] border-t border-line">
          {faq.map((f, i) => (
            <details key={f.question} open={i === 0} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-1 py-6 font-display text-[clamp(21px,2.2vw,26px)] leading-snug [&::-webkit-details-marker]:hidden">
                {f.question}
                <i className="grid size-10 flex-none place-items-center rounded-full border border-line transition-transform duration-300 group-open:rotate-45 group-open:border-ink group-open:bg-ink group-open:text-[#fbf8f2]">
                  <Plus />
                </i>
              </summary>
              <p className="max-w-[62ch] px-1 pr-[60px] pb-6 text-mute">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
