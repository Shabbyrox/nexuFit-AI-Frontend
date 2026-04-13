// src/components/DashboardCTA.tsx
export default function DashboardCTA() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-28 sm:px-8">
      <div className="mb-14 text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">Your Dashboard</p>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Analyze Your <span className="gradient-text">Meal</span></h2>
        <p className="mx-auto mt-4 max-w-lg text-foreground-muted">The interactive dashboard has been moved to its own page.</p>
        <div className="mt-6">
          <a href="/dashboard" className="rounded-xl bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-all duration-300 hover:bg-accent-hover hover:shadow-xl">Open Dashboard</a>
        </div>
      </div>
    </section>
  );
}
