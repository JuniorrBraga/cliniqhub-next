"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section
      id="contact"
      className="py-20 lg:py-28 relative overflow-hidden"
      aria-label="Agende uma demonstração do CLINIQ"
      style={{ background: "var(--navy)" }}
    >
      {/* Background decorations */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: "rgba(77,182,172,0.12)" }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full blur-[100px] pointer-events-none"
        style={{ background: "rgba(77,182,172,0.08)" }}
        aria-hidden="true"
      />

      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-5 lg:px-10 text-center"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
      >
        <span
          className="inline-block text-xs font-medium px-3 py-1.5 rounded-lg mb-6 border"
          style={{
            color: "var(--teal)",
            background: "rgba(77,182,172,0.1)",
            borderColor: "rgba(77,182,172,0.2)",
          }}
        >
          Comece hoje
        </span>

        <h2
          className="text-4xl lg:text-6xl xl:text-7xl leading-[0.95] tracking-tight font-semibold mb-6"
          style={{ color: "var(--white)" }}
        >
          Pronto para colocar
          <br />
          sua clínica no{" "}
          <span style={{ color: "var(--teal)" }}>piloto automático</span>?
        </h2>

        <p
          className="text-base lg:text-xl leading-relaxed max-w-2xl mx-auto mb-10"
          style={{ color: "rgba(255,255,255,0.6)" }}
        >
          Onboarding em 72h. Primeiros resultados visíveis na primeira semana.
          Sem contrato de fidelidade.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/5511999999999?text=Quero%20conhecer%20o%20CLINIQ"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl text-base font-medium transition-all duration-200 hover:brightness-105 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[--teal] shadow-lg"
            style={{ background: "var(--teal)", color: "var(--navy)" }}
          >
            {/* WhatsApp icon */}
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M10 1.5a8.5 8.5 0 017.13 13.13L18.5 18.5l-3.94-1.35A8.5 8.5 0 1110 1.5z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M7 9c.4.8 1 1.6 2 2.2.8.5 2 .8 2.5.6.4-.1.6-.5.7-.8s.1-.6-.1-.7c-.4-.3-1-.5-1.3-.4-.3.1-.5.4-.8.4C9.3 10.4 8.6 9.5 8 8.9c-.2-.2 0-.5.1-.8.1-.3.3-.9 0-1.3C8 6.5 7.7 6 7.4 5.9c-.3-.1-.6-.1-.9.1s-.8.7-.8 1.3c0 .5.2 1.1.3 1.2L7 9z"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
            Falar no WhatsApp
          </a>

          <a
            href="#pricing"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white border"
            style={{
              color: "var(--white)",
              borderColor: "rgba(255,255,255,0.2)",
              background: "transparent",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.05)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
            }}
          >
            Ver planos e preços
          </a>
        </div>

        {/* Trust signals */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
          {[
            "Onboarding em 72h",
            "Sem fidelidade",
            "Suporte via WhatsApp",
            "Resultados em 7 dias",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <circle cx="7" cy="7" r="6" fill="rgba(77,182,172,0.15)"/>
                <path d="M4 7l2 2 4-4" stroke="var(--teal)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="text-sm" style={{ color: "rgba(255,255,255,0.6)" }}>
                {item}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
