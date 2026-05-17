"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "47+", label: "Clínicas ativas", sub: "em todo o Brasil" },
  { value: "R$14.970", label: "MRR médio", sub: "com 10 clientes no Crescimento" },
  { value: "73%", label: "Redução de no-show", sub: "com confirmação automática" },
  { value: "4.9★", label: "Avaliação no Google", sub: "filtro de reputação ativo" },
];

const getBorderRight = (i: number) => {
  if (i === stats.length - 1) return "";
  if (i === 1) return "lg:border-r";
  return "border-r";
};

export default function Stats() {
  return (
    <section
      className="relative z-10 py-8 lg:py-12"
      aria-label="Métricas CLINIQ"
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl overflow-hidden border"
          style={{
            background: "var(--white)",
            borderColor: "var(--border)",
            boxShadow: "0 4px 24px rgba(15,46,74,0.06)",
          }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`p-6 lg:p-8 flex flex-col gap-1 ${getBorderRight(i)} ${i < 2 ? "border-b lg:border-b-0" : ""}`}
              style={{ borderColor: "var(--border)" }}
            >
              <span
                className="text-3xl lg:text-4xl tracking-tight font-semibold"
                style={{ color: "var(--navy)" }}
              >
                {stat.value}
              </span>
              <span
                className="text-sm font-medium"
                style={{ color: "var(--navy)" }}
              >
                {stat.label}
              </span>
              <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                {stat.sub}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
