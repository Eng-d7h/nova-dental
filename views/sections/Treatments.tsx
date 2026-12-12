"use client";

import { useEffect } from "react";
import { useNova } from "@/controllers/NovaProvider";
import { ChevronLeft, ChevronRight } from "@/views/ui/Icons";

export default function Treatments() {
  const { treatment: t, booking } = useNova();
  const last = t.step === t.total - 1;

  /* Arrow keys move through the steps while this section is on screen */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const r = document.getElementById("treatments")?.getBoundingClientRect();
      if (!r || r.top > innerHeight / 2 || r.bottom < innerHeight / 2) return;
      if ((e.target as HTMLElement).tagName === "INPUT") return;
      if (e.key === "ArrowRight") t.next();
      if (e.key === "ArrowLeft") t.prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [t]);

  return (
    <section id="treatments" className="relative z-[2] flex min-h-svh flex-col items-center justify-between px-[max(6vw,20px)] pt-[100px] pb-12 text-center">
      <div id="tooth-stage" aria-hidden="true" className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing" />

      <div role="tablist" aria-label="Treatments" className="no-scrollbar relative flex max-w-full gap-1.5 overflow-x-auto rounded-full border border-line bg-surface/80 p-1.5">
        {t.treatments.map((x, i) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={i === t.index}
            onClick={() => t.select(i)}
            className={`min-h-11 flex-none rounded-full px-5 text-[15px] transition-colors ${
              i === t.index ? "bg-ink text-[#fbf8f2]" : "text-mute hover:text-ink"
            }`}
          >
            {x.name}
          </button>
        ))}
      </div>

      <div className="relative w-full max-w-[520px]" aria-live="polite">
        <small className="mb-3 block text-[13px] tracking-[0.06em] text-gold">
          STEP {t.step + 1} OF {t.total}
        </small>
        <h2 className="mb-2 text-[clamp(34px,3.6vw,44px)]">{t.current.title}</h2>
        <p className="mx-auto mb-[22px] max-w-[36ch] text-mute">{t.current.text}</p>
        <div className="flex items-center justify-center gap-[18px]">
          <button className="circle" onClick={t.prev} disabled={t.step === 0} aria-label="Previous step">
            <ChevronLeft />
          </button>
          <div className="flex gap-2" aria-hidden="true">
            {t.treatment.steps.map((s, i) => (
              <i key={s.title} className={`h-[7px] rounded-full transition-all duration-300 ${i === t.step ? "w-[26px] bg-ink" : "w-[7px] bg-[#d6cdbf]"}`} />
            ))}
          </div>
          <button className="circle" onClick={t.next} aria-label={last ? "Start again" : "Next step"}>
            <ChevronRight />
          </button>
        </div>
        <div className="mt-[18px] text-sm text-mute">
          {t.treatment.meta}
          <a href="#book" className="ms-2.5 text-ink underline" onClick={() => booking.preset({ treatment: t.treatment.id })}>
            Book this
          </a>
        </div>
      </div>
    </section>
  );
}
