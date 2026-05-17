const partners = [
  "CRM Inteligente",
  "WhatsApp Business",
  "Google My Business",
  "Meta Ads",
  "Google Analytics",
  "Calendário Inteligente",
  "IA Nativa",
  "CAPI Server-Side",
];

export default function Marquee() {
  const doubled = [...partners, ...partners];

  return (
    <section
      className="py-10 border-y overflow-hidden"
      aria-label="Tecnologias integradas ao CLINIQ"
      style={{ background: "var(--white)", borderColor: "var(--border)" }}
    >
      <p
        className="text-center text-xs font-medium uppercase tracking-widest mb-6 px-5"
        style={{ color: "var(--text-muted)" }}
      >
        Integrado com as melhores plataformas
      </p>

      <div className="relative">
        {/* Fade edges */}
        <div
          className="absolute inset-y-0 left-0 w-20 lg:w-40 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, var(--white), transparent)" }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-y-0 right-0 w-20 lg:w-40 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, var(--white), transparent)" }}
          aria-hidden="true"
        />

        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {doubled.map((p, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-8 text-sm font-medium whitespace-nowrap"
              style={{ color: "var(--text-muted)" }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ background: "var(--teal)" }}
                aria-hidden="true"
              />
              {p}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
