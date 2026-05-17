"use client";

import { motion } from "framer-motion";

export default function MidCTA() {
  return (
    <section
      className="py-24 lg:py-36 relative overflow-hidden"
      aria-label="Experimente o CLINIQ"
      style={{ background: "var(--navy)" }}
    >
      {/* Decoration */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[130px] pointer-events-none"
        style={{ background: "rgba(77,182,172,0.1)" }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-1/4 w-[300px] h-[300px] rounded-full blur-[100px] pointer-events-none"
        style={{ background: "rgba(77,182,172,0.07)" }}
        aria-hidden="true"
      />

      <motion.div
        className="max-w-3xl mx-auto px-5 lg:px-10 text-center relative z-10"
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
          Experimente agora
        </span>

        <h2
          className="text-3xl lg:text-5xl xl:text-6xl leading-tight tracking-tight font-semibold mb-5"
          style={{ color: "var(--white)" }}
        >
          Veja o CLINIQ
          <br />
          funcionando na sua clínica.
        </h2>

        <p
          className="text-base lg:text-xl leading-relaxed max-w-[480px] mx-auto mb-10"
          style={{ color: "rgba(255,255,255,0.55)" }}
        >
          Em 15 minutos mostramos ao vivo como o sistema capturaria, converteria
          e confirmaria os pacientes da sua clínica hoje.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/5511999999999?text=Quero%20ver%20uma%20demo%20do%20CLINIQ"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-base font-medium transition-all duration-200 hover:brightness-105 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[--teal] shadow-lg"
            style={{ background: "var(--teal)", color: "var(--navy)" }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M9 1a8 8 0 016.71 12.37L17 17l-3.67-1.27A8 8 0 119 1z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
              <path d="M6.5 8.5c.35.7.9 1.42 1.75 2 .7.44 1.75.7 2.2.53.35-.12.55-.44.6-.7.07-.27.1-.54-.08-.65-.35-.27-.9-.45-1.15-.37-.25.08-.43.35-.7.35-.7-.03-1.26-.83-1.76-1.35-.17-.2 0-.46.1-.7.1-.28.27-.8 0-1.15-.2-.28-.44-.68-.7-.77-.26-.1-.52-.1-.78.08-.27.18-.7.62-.7 1.14 0 .46.17 1.02.28 1.1L6.5 8.5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            Agendar demonstração
          </a>
          <a
            href="#pricing"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-medium transition-all duration-200 border hover:bg-white/5 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
            style={{
              color: "rgba(255,255,255,0.8)",
              borderColor: "rgba(255,255,255,0.15)",
            }}
          >
            Ver planos →
          </a>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {[
            "Setup guiado em 72h",
            "Templates prontos",
            "Suporte via WhatsApp",
            "Sem fidelidade",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border"
              style={{
                color: "rgba(255,255,255,0.5)",
                borderColor: "rgba(255,255,255,0.1)",
              }}
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                <path d="M2 5l2 2 4-4" stroke="var(--teal)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {item}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
