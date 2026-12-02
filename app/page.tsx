import { SITE_CONFIG } from "@/content/site";

export default function HomePage() {
  return (
    <section className="surface-ink py-24">
      <div className="container-grid">
        <h1 className="font-display text-5xl font-bold tracking-tight">
          {SITE_CONFIG.name}
        </h1>
        <p className="mt-4 text-lg text-[var(--ink-muted)]">
          {SITE_CONFIG.roleLine}
        </p>
      </div>
    </section>
  );
}
