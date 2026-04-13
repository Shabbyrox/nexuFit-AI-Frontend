// src/components/Hero.tsx
export default function Hero() {
  return (
    <section className="relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden px-5 pt-24 text-center">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-20 right-0 h-[300px] w-[300px] rounded-full bg-accent/5 blur-[100px]" />

      <div className="animate-fade-in mb-6 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5 text-xs font-medium text-accent">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        Powered by 3D Monocular Depth Estimation
      </div>

      <h1 className="animate-slide-up max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
        Know <span className="gradient-text">Exactly </span> What&apos;s On
        <br className="hidden sm:block" /> Your Plate
      </h1>

      <p className="animate-slide-up mt-6 max-w-xl text-base leading-relaxed text-foreground-muted sm:text-lg">
        Place your <span className="font-semibold text-accent">palm</span> next to any meal, snap a photo, and let our AI calculate precise volume and macros using 3D depth reconstruction.
      </p>

      <div className="animate-slide-up mt-10 flex flex-wrap items-center justify-center gap-4">
        <a
          href="/signup"
          className="rounded-xl bg-accent px-7 py-3.5 text-sm font-semibold text-black shadow-lg shadow-accent/25 transition-all duration-300 hover:bg-accent-hover hover:shadow-xl hover:shadow-accent/35 hover:-translate-y-0.5"
        >
          Try It Now
        </a>
        <a
          href="#how-it-works"
          className="rounded-xl border border-card-border bg-card-bg px-7 py-3.5 text-sm font-semibold text-foreground-muted backdrop-blur transition-all duration-300 hover:border-card-hover-border hover:text-accent"
        >
          How It Works
        </a>
      </div>

      <div className="mt-16 animate-float">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-foreground-muted/50">
          <polyline points="7 13 12 18 17 13" />
          <polyline points="7 6 12 11 17 6" />
        </svg>
      </div>
    </section>
  );
}
