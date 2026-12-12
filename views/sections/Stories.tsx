import Image from "next/image";
import { reviews } from "@/models/reviews";
import SectionHead from "@/views/ui/SectionHead";

export default function Stories() {
  return (
    <section id="stories" className="relative z-[2] bg-ink px-[max(6vw,20px)] py-[clamp(90px,11vw,150px)] text-[#f3eee5]">
      <div className="mx-auto max-w-[1180px]">
        <SectionHead dark eyebrow="PATIENT STORIES" title={<>In their <em>words.</em></>} text="What patients notice first is how calm the whole visit feels." />
        <div className="grid gap-[clamp(16px,2.4vw,28px)] md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.initials} className="flex flex-col gap-[26px] rounded-[28px] border border-white/10 px-[30px] py-[34px]">
              <span className="text-sm tracking-[3px] text-gold-light" aria-label="5 out of 5">★★★★★</span>
              <blockquote className="font-display text-2xl leading-[1.35] italic">“{r.quote}”</blockquote>
              <figcaption className="mt-auto flex items-center gap-3 text-[14.5px]">
                <Image src={r.photo} alt="" width={52} height={52} className="size-[52px] rounded-full border border-white/15 object-cover" />
                <div>
                  {r.initials}
                  <small className="block text-[12.5px] text-[#8f938e]">{r.treatment} · sample review</small>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
        <span className="mt-[26px] inline-block text-[12.5px] text-[#8f938e]">
          Sample reviews with stock photos for this concept. A live site shows the clinic&apos;s real patient reviews.
        </span>
      </div>
    </section>
  );
}
