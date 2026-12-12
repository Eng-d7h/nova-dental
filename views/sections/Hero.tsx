export default function Hero() {
  return (
    <section id="hero" className="relative z-[2] flex min-h-svh items-end px-[max(6vw,20px)] pt-[100px] pb-12">
      <div className="mx-auto flex w-full max-w-[1240px] flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="mb-2.5 text-[clamp(40px,4.6vw,60px)]">
            Care you can <em className="text-gold italic">see.</em>
          </h1>
          <p className="max-w-[30ch] text-base text-mute">Watch your treatment in 3D, then book in three taps.</p>
        </div>
        <a href="#treatments" className="underline-link">See treatments</a>
      </div>
    </section>
  );
}
