"use client";

import { motion, type Variants } from "framer-motion";

const testimonials = [
  {
    quote:
      "Em 3 semanas a taxa de no-show caiu de 35% para 8%. Minha recepcionista parou de ligar para confirmar consultas — a IA faz tudo.",
    author: "Dra. Camila Ferreira",
    role: "Clínica Rejuvenece — São Paulo, SP",
    avatar: "CF",
    rating: 5,
    color: "#4DB6AC",
  },
  {
    quote:
      "Antes eu tinha leads mas eles sumiam. Agora a IA faz follow-up no WhatsApp e converte até 40% dos que não agendaram de primeira.",
    author: "Marina Salles",
    role: "Studio Belle Vie — Curitiba, PR",
    avatar: "MS",
    rating: 5,
    color: "#0F2E4A",
  },
  {
    quote:
      "Minha nota no Google saiu de 4.1 para 4.9 em dois meses. O sistema filtra quem vai avaliar e ainda responde todas as reviews sozinho.",
    author: "Dr. Ricardo Pinto",
    role: "Clínica Vivance — Belo Horizonte, MG",
    avatar: "RP",
    rating: 5,
    color: "#1A4A6E",
  },
  {
    quote:
      "O dashboard de conversão me mostrou que eu perdia 60% dos leads na etapa de follow-up. Corrigi isso e faturamento subiu 42% no mês seguinte.",
    author: "Fernanda Costa",
    role: "Espaço Lunare — Florianópolis, SC",
    avatar: "FC",
    rating: 5,
    color: "#38A89D",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} estrelas`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path
            d="M7 1.5l1.7 3.5 3.8.55-2.75 2.68.65 3.78L7 10.2l-3.4 1.81.65-3.78L1.5 5.55l3.8-.55L7 1.5z"
            fill="var(--teal)"
            stroke="var(--teal)"
            strokeWidth="0.5"
          />
        </svg>
      ))}
    </div>
  );
}

const testimonialsContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 lg:py-28"
      aria-label="Depoimentos de clientes CLINIQ"
      style={{ background: "var(--surface)" }}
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
          <div>
            <span
              className="inline-block text-xs font-medium px-3 py-1.5 rounded-lg mb-4 border"
              style={{
                color: "var(--teal)",
                background: "var(--teal-soft)",
                borderColor: "rgba(77,182,172,0.25)",
              }}
            >
              Depoimentos
            </span>
            <h2
              className="text-3xl lg:text-5xl leading-tight tracking-tight font-semibold"
              style={{ color: "var(--navy)" }}
            >
              Clínicas que já
              <br />
              estão no automático.
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div
              className="text-center px-5 py-3 rounded-xl border"
              style={{ background: "var(--white)", borderColor: "var(--border)" }}
            >
              <p className="text-2xl tracking-tight font-semibold" style={{ color: "var(--navy)" }}>4.9</p>
              <Stars count={5} />
              <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>média de avaliação</p>
            </div>
          </div>
        </motion.div>

        {/* Testimonials grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
          variants={testimonialsContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="rounded-2xl p-7 flex flex-col gap-5 border transition-shadow duration-300 hover:shadow-lg"
              style={{ background: "var(--white)", borderColor: "var(--border)" }}
            >
              <Stars count={t.rating} />

              <blockquote
                className="text-base leading-relaxed"
                style={{ color: "var(--navy)" }}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-3 mt-auto">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs text-white font-medium shrink-0"
                  style={{ background: t.color }}
                  aria-hidden="true"
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: "var(--navy)" }}>
                    {t.author}
                  </p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
