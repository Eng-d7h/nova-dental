"use client";

import Image from "next/image";
import { useNova } from "@/controllers/NovaProvider";
import { doctors } from "@/models/doctors";
import SectionHead from "@/views/ui/SectionHead";

export default function Doctors() {
  const { booking } = useNova();
  return (
    <section id="doctors" className="relative z-[2] bg-bg px-[max(6vw,20px)] py-[clamp(90px,11vw,150px)]">
      <div className="mx-auto max-w-[1180px]">
        <SectionHead
          eyebrow="OUR DOCTORS"
          title={<>Three specialists, <em>one studio.</em></>}
          text="Choose your doctor when you book, or let us match you to the right one."
        />
        <div className="grid gap-11 md:grid-cols-3 md:gap-[clamp(16px,2.4vw,32px)]">
          {doctors.map((d) => (
            <article key={d.id} className="group">
              <div className="relative mb-[22px] aspect-[3/3.9] max-w-[340px] overflow-hidden rounded-t-full rounded-b-[28px] border border-line bg-[#e9e2d6] md:max-w-none">
                <Image
                  src={d.photo}
                  alt={d.name}
                  fill
                  sizes="(max-width: 768px) 90vw, 33vw"
                  className="object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]"
                  style={{ objectPosition: d.focus }}
                />
              </div>
              <h3 className="mb-1 text-[28px]">{d.name}</h3>
              <span className="mb-2.5 block text-sm tracking-[0.02em] text-gold">{d.role}</span>
              <p className="mb-4 text-[15.5px] text-mute">{d.bio}</p>
              <a href="#book" onClick={() => booking.preset({ doctor: d.id })} className="border-b border-ink pb-[3px] text-[14.5px]">
                Book with {d.lastName}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
