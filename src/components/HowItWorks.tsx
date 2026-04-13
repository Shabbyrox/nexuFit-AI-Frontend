// src/components/HowItWorks.tsx
function IconPalm() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
      <path d="M18 11V6a2 2 0 0 0-4 0v1M14 10V4a2 2 0 0 0-4 0v6M10 10V5a2 2 0 0 0-4 0v9" />
      <path d="M18 11a2 2 0 0 1 4 0v3a8 8 0 0 1-8 8h-2c-2.5 0-4.5-1-6.5-3l-2.3-2.3a2 2 0 0 1 2.83-2.83L8 15" />
    </svg>
  );
}

function IconCamera() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

function IconCube() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  );
}

const steps = [
  {
    icon: <IconPalm />,
    title: "Place Your Palm",
    description:
      "Place your palm next to the food. Your palm acts as a fiducial reference to establish real‑world scale in a 2D photo.",
  },
  {
    icon: <IconCamera />,
    title: "Snap a Photo",
    description:
      "Take a photo of your meal with the palm visible. Our AI uses monocular depth estimation to reconstruct the 3D geometry.",
  },
  {
    icon: <IconCube />,
    title: "Get 3D Results",
    description:
      "Receive accurate volumetric data and macro breakdowns — calories, protein, carbs, and fats — in seconds.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8">
      <div className="mb-14 text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">The Science</p>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          How <span className="gradient-text">NexusFit AI</span> Works
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-foreground-muted">
          We solve the Scale Ambiguity problem by using your palm as a fiducial marker — giving our model the reference it needs to estimate real‑world dimensions from a single photo.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {steps.map((step, i) => (
          <div key={step.title} className="group glass rounded-2xl p-7 transition-all duration-300 hover:border-card-hover-border hover:-translate-y-1">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-xs font-bold text-accent">{String(i + 1).padStart(2, "0")}</span>
              {step.icon}
            </div>
            <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
            <p className="text-sm leading-relaxed text-foreground-muted">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
