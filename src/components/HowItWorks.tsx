"use client";

import { motion, type Variants } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Onboarding em 72h",
    description:
      "Fazemos o setup completo: site two-step, integrações CRM, configuração de IA e treinamento. Você não precisa tocar em nada técnico.",
    detail: "Site + CRM + IA configurados",
  },
  {
    number: "02",
    title: "Leads entram. IA trabalha.",
    description:
      "Cada lead capturado entra direto no pipeline. A IA faz follow-up no WhatsApp automaticamente e tenta reagendar quem some.",
    detail: "Zero trabalho manual de conversão",
  },
  {
    number: "03",
    title: "Consultas confirmadas",
    description:
      "3 confirmações automáticas antes da consulta. Quem não confirma recebe uma mensagem de reagendamento. No-show desaparece.",
    detail: "Redução de até 73% de no-show",
  },
  {
    number: "04",
    title: "Reputação no automático",
    description:
      "Pós-atendimento, só satisfeitos recebem o link do Google. A IA responde cada avaliação. Sua nota cresce sem você pedir.",
    detail: "Nota 4.9★ em média",
  },
];

const stepsContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const stepVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-20 lg:py-28 relative"
      aria-label="Como o CLINIQ funciona"
      style={{ background: "var(--surface)" }}
    >
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[120px] pointer-events-none opacity-10"
        style={{ background: "var(--teal)" }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-5 lg:px-10 relative z-10">
        {/* Header */}
        <motion.div
          className="max-w-2xl mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <span
            className="inline-block text-xs font-medium px-3 py-1.5 rounded-lg mb-4 border"
            style={{
              color: "var(--teal)",
              background: "var(--teal-soft)",
              borderColor: "rgba(77,182,172,0.25)",
            }}
          >
            Como funciona
          </span>
          <h2
            className="text-3xl lg:text-5xl leading-tight tracking-tight font-semibold"
            style={{ color: "var(--navy)" }}
          >
            Do lead ao
            <br />
            Google 5 estrelas.
          </h2>
          <p
            className="mt-4 text-base leading-relaxed"
            style={{ color: "var(--text-muted)" }}
          >
            Cada etapa do ciclo de vendas automatizada. Você foca no atendimento.
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          variants={stepsContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {steps.map((step, i) => (
            <motion.div
              key={i}
              variants={stepVariants}
              className="relative rounded-2xl p-7 lg:p-8 flex flex-col gap-4 border transition-shadow duration-300 hover:shadow-lg group"
              style={{
                background: "var(--white)",
                borderColor: "var(--border)",
              }}
            >
              {/* Number */}
              <div className="flex items-start justify-between">
                <span
                  className="text-4xl lg:text-5xl tracking-tighter leading-none font-semibold"
                  style={{ color: "var(--teal)", opacity: 0.2 }}
                  aria-hidden="true"
                >
                  {step.number}
                </span>
                {/* Detail pill */}
                <span
                  className="text-xs px-3 py-1 rounded-lg border"
                  style={{
                    color: "var(--navy-mid)",
                    background: "rgba(26,74,110,0.05)",
                    borderColor: "var(--border)",
                  }}
                >
                  {step.detail}
                </span>
              </div>

              {/* Content */}
              <div>
                <h3
                  className="text-xl lg:text-2xl tracking-tight font-semibold mb-2"
                  style={{ color: "var(--navy)" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--text-muted)" }}
                >
                  {step.description}
                </p>
              </div>

              {/* Bottom line accent */}
              <div
                className="absolute bottom-0 left-7 right-7 h-px rounded-full transition-all duration-300 group-hover:opacity-100 opacity-0"
                style={{ background: "linear-gradient(to right, var(--teal), transparent)" }}
                aria-hidden="true"
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Timeline connector — hidden on mobile to avoid horizontal scroll */}
        <div className="mt-16 hidden md:flex items-center gap-0 pb-2" aria-hidden="true">
          {["Captar", "Converter", "Confirmar", "Fidelizar"].map((label, i) => (
            <div key={i} className="flex items-center flex-1 min-w-0">
              <div className="flex flex-col items-center gap-2 flex-shrink-0">
                <motion.div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs border"
                  style={{
                    background: i === 0 ? "var(--navy)" : "var(--white)",
                    borderColor: i === 0 ? "var(--navy)" : "var(--border)",
                    color: i === 0 ? "white" : "var(--text-muted)",
                  }}
                  initial={{ scale: 0.7, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1, ease: "easeOut" }}
                >
                  {i + 1}
                </motion.div>
                <span className="text-xs whitespace-nowrap" style={{ color: "var(--text-muted)" }}>
                  {label}
                </span>
              </div>
              {i < 3 && (
                <div
                  className="flex-1 h-px mx-2"
                  style={{ background: "var(--border)" }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
