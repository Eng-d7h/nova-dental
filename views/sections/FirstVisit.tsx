import SectionHead from "@/views/ui/SectionHead";

const steps = [
  { label: "STEP ONE", title: "Consultation", text: "We listen, take a look and make a quick 3D scan of your teeth.", tag: "About 30 min" },
  { label: "STEP TWO", title: "Your plan", text: "You see your treatment in 3D, with a written price, before anything begins.", tag: "Same visit" },
  { label: "STEP THREE", title: "Treatment", text: "At a pace that suits you, with your doctor checking in at every step.", tag: "When you are ready" },
];

export default function FirstVisit() {
  return (
    <section id="first" className="relative z-[2] bg-bg px-[max(6vw,20px)] pb-[clamp(90px,11vw,150px)]">
      <div className="mx-auto max-w-[1180px]">
        <SectionHead eyebrow="YOUR FIRST VISIT" title={<>Nothing <em>unexpected.</em></>} text="Every new patient follows the same calm, clear path." />
        <div className="grid border-t border-line md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className={`border-b border-line py-[26px] md:border-b-0 md:pt-[30px] md:pb-0 ${i ? "md:border-s md:ps-7" : "md:pe-7"}`}>
              <small className="text-[12.5px] tracking-[0.08em] text-gold">{s.label}</small>
              <h3 className="mt-2.5 mb-2 text-[30px]">{s.title}</h3>
              <p className="text-mute">{s.text}</p>
              <span className="mt-3.5 inline-block rounded-full border border-line bg-surface px-3.5 py-[7px] text-[13.5px]">{s.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
