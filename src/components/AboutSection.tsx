// src/components/AboutSection.tsx
export default function AboutSection() {
  const stats = [
    { stat: "< 5s", label: "Analysis Time" },
    { stat: "95%+", label: "Volume Accuracy" },
    { stat: "1 Photo", label: "That's All You Need" },
  ];

  return (
    <section id="about" className="border-t border-card-border">
      <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">About The Project</p>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Why <span className="gradient-text">NexusFit AI</span>?</h2>
        <p className="mx-auto mt-6 max-w-2xl text-foreground-muted leading-relaxed">
          Traditional calorie tracking relies on manual estimation or crude weight‑based databases. NexusFit AI tackles the <span className="font-semibold text-accent"> Scale Ambiguity Problem </span> in computer vision — a fundamental challenge where 2D images lose all sense of real‑world size. By using your palm as a biometric fiducial marker and applying 3D Monocular Depth Estimation via our Java / Spring Boot backend, we reconstruct the volumetric geometry of any food item, delivering lab‑grade macro estimates from a single smartphone photo.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {stats.map((item) => (
            <div key={item.label} className="glass rounded-2xl p-6 transition-all duration-300 hover:border-card-hover-border">
              <p className="text-3xl font-bold gradient-text">{item.stat}</p>
              <p className="mt-1 text-sm text-foreground-muted">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
