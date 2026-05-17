"use client";

import { useEffect, useRef } from "react";
import { motion, type Variants } from "framer-motion";

const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" stroke="currentColor" strokeWidth="1.6"/>
      </svg>
    ),
    title: "Site two-step com SEO local",
    description:
      "Landing page otimizada com calendário CRM embutido. Captura o lead, coleta intenção e já oferece o agendamento sem fricção.",
    tag: "Captação",
    large: true,
    dark: true,
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
        <circle cx="8.5" cy="11.5" r="1" fill="currentColor"/>
        <circle cx="12" cy="11.5" r="1" fill="currentColor"/>
        <circle cx="15.5" cy="11.5" r="1" fill="currentColor"/>
      </svg>
    ),
    title: "IA de follow-up no WhatsApp",
    description:
      "Leads que não agendaram recebem mensagens humanizadas automaticamente até converter.",
    tag: "Conversão",
    large: false,
    dark: false,
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 4h16v16H4V4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
        <path d="M8 4v16M16 4v16M4 12h16M4 8h4M4 16h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
    title: "Confirmação automática",
    description:
      "Disparo 48h, 24h e 2h antes da consulta. No-show cai até 73% na primeira semana.",
    tag: "No-show",
    large: false,
    dark: false,
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Filtro de avaliação + Google",
    description:
      "Só clientes satisfeitos recebem o link do Google. A IA ainda responde cada review automaticamente.",
    tag: "Reputação",
    large: false,
    dark: false,
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.6"/>
        <path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        <path d="M6 8h4M6 11h8M6 14h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
    ),
    title: "Pipeline com dashboard de conversão",
    description:
      "Veja cada lead por etapa. Sabe exatamente onde estão perdendo e o que otimizar.",
    tag: "Inteligência",
    large: false,
    dark: false,
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Meta CAPI server-side",
    description:
      "Evento de conversão enviado direto do servidor. Dados precisos, campanhas melhores, custo por lead menor.",
    tag: "Inteligência",
    large: false,
    dark: false,
    wide: true,
  },
];

const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll<HTMLElement>(".spotlight");
    if (!cards) return;
    const handlers = Array.from(cards).map((card) => {
      const fn = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      };
      card.addEventListener("mousemove", fn);
      return { card, fn };
    });
    return () => handlers.forEach(({ card, fn }) => card.removeEventListener("mousemove", fn));
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="py-20 lg:py-28"
      aria-label="Soluções CLINIQ"
      style={{ background: "var(--white)" }}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        {/* Header */}
        <motion.div
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <div className="max-w-xl">
            <span
              className="inline-block text-xs font-medium px-3 py-1.5 rounded-lg mb-4 border"
              style={{
                color: "var(--teal)",
                background: "var(--teal-soft)",
                borderColor: "rgba(77,182,172,0.25)",
              }}
            >
              O que está incluso
            </span>
            <h2
              className="text-3xl lg:text-5xl leading-tight tracking-tight font-semibold"
              style={{ color: "var(--navy)" }}
            >
              Tudo que sua clínica
              <br />
              precisa para crescer.
            </h2>
          </div>
          <p
            className="max-w-sm text-base lg:text-right leading-relaxed"
            style={{ color: "var(--text-muted)" }}
          >
            Cada recurso é pensado para fechar o ciclo — da captação à reputação
            — sem você precisar gerenciar nada manualmente.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-fr"
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {/* Card grande — dark */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="lg:row-span-2 rounded-[28px] p-8 lg:p-10 flex flex-col justify-between min-h-[400px] lg:min-h-full spotlight cursor-default"
            style={{ background: "var(--navy)", color: "white" }}
          >
            <div>
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: "rgba(77,182,172,0.15)", color: "var(--teal)" }}
              >
                {features[0].icon}
              </div>
              <span
                className="text-xs px-2.5 py-1 rounded-lg mb-4 inline-block"
                style={{ background: "rgba(77,182,172,0.15)", color: "var(--teal)" }}
              >
                {features[0].tag}
              </span>
              <h3 className="text-2xl lg:text-3xl tracking-tight font-semibold mt-2 mb-4">
                {features[0].title}
              </h3>
              <p className="leading-relaxed text-base" style={{ color: "rgba(255,255,255,0.65)" }}>
                {features[0].description}
              </p>
            </div>

            {/* Mini mockup */}
            <div
              className="mt-8 rounded-xl p-4"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-red-400" />
                <div className="w-2 h-2 rounded-full bg-yellow-400" />
                <div className="w-2 h-2 rounded-full bg-green-400" />
              </div>
              <div className="space-y-2">
                <div className="h-2 rounded-full w-3/4" style={{ background: "rgba(255,255,255,0.15)" }} />
                <div className="h-2 rounded-full w-1/2" style={{ background: "rgba(255,255,255,0.1)" }} />
                <div
                  className="mt-4 rounded-lg p-3 flex items-center gap-3"
                  style={{ background: "rgba(77,182,172,0.15)", border: "1px solid rgba(77,182,172,0.2)" }}
                >
                  <div className="w-7 h-7 rounded-lg" style={{ background: "rgba(77,182,172,0.3)" }} />
                  <div className="flex-1 space-y-1.5">
                    <div className="h-1.5 rounded-full w-full" style={{ background: "rgba(255,255,255,0.2)" }} />
                    <div className="h-1.5 rounded-full w-3/4" style={{ background: "rgba(255,255,255,0.1)" }} />
                  </div>
                  <div
                    className="text-[9px] px-2 py-0.5 rounded font-medium"
                    style={{ background: "var(--teal)", color: "var(--navy)" }}
                  >
                    Agendar
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Cards normais */}
          {features.slice(1).map((f, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className={`rounded-[28px] p-7 flex flex-col justify-between min-h-[200px] spotlight cursor-default border ${
                f.wide ? "md:col-span-2" : ""
              }`}
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <div>
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: "var(--teal-soft)", color: "var(--teal)" }}
                >
                  {f.icon}
                </div>
                <span
                  className="text-[10px] px-2.5 py-1 rounded-lg mb-3 inline-block border"
                  style={{
                    color: "var(--navy-mid)",
                    background: "rgba(26,74,110,0.06)",
                    borderColor: "rgba(26,74,110,0.1)",
                  }}
                >
                  {f.tag}
                </span>
                <h3
                  className="text-xl tracking-tight font-semibold mt-2 mb-2"
                  style={{ color: "var(--navy)" }}
                >
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {f.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
