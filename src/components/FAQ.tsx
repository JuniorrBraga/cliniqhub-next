"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const faqs = [
  {
    q: "O que exatamente o CLINIQ entrega?",
    a: "Um sistema completo instalado no seu CRM com site two-step otimizado para SEO local, calendário de agendamento integrado, IA de follow-up no WhatsApp, confirmação automática de consultas, filtro de avaliação pós-atendimento, IA respondendo seus reviews no Google e dashboard de conversão por etapa.",
  },
  {
    q: "A IA realmente vende e confirma sozinha?",
    a: "Sim. A IA faz follow-up para leads que não agendaram, tenta reagendar quem some e dispara confirmações 48h, 24h e 2h antes da consulta. Você define as regras no onboarding — ela executa sem intervenção humana.",
  },
  {
    q: "Quanto tempo leva para entrar no ar?",
    a: "O onboarding completo é feito em 72 horas. Nesse prazo configuramos o site, o CRM, as automações de IA e treinamos o sistema com os dados da sua clínica. Na maioria dos casos, os primeiros leads automatizados chegam ainda na primeira semana.",
  },
  {
    q: "Preciso de conhecimento técnico para usar?",
    a: "Não. O CLINIQ foi desenhado para que o dono da clínica não precise tocar em nada técnico. Você acompanha pelo dashboard — e a IA cuida do resto. Nosso time faz todo o setup e fica disponível via WhatsApp para suporte.",
  },
  {
    q: "Como funciona o filtro de avaliação do Google?",
    a: "Após o atendimento, o sistema envia uma pesquisa de satisfação rápida. Clientes satisfeitos recebem automaticamente o link para avaliar no Google. Insatisfeitos são direcionados para uma resposta interna — evitando reviews negativos públicos. A IA ainda responde cada review publicado no seu perfil.",
  },
  {
    q: "Há contrato de fidelidade?",
    a: "Não. Você paga mensalmente e pode cancelar quando quiser. O setup é um investimento único e não é devolvido em caso de cancelamento. Os planos têm mensalidade fixa sem surpresas.",
  },
];

function AccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: (typeof faqs)[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className="border-b last:border-0"
      style={{ borderColor: "rgba(15,46,74,0.08)" }}
    >
      <button
        className="w-full flex items-center justify-between gap-4 py-6 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[--teal] focus-visible:ring-offset-2 rounded-sm"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span
          className="text-base lg:text-lg"
          style={{ color: "var(--navy)" }}
        >
          {item.q}
        </span>
        <span
          className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200"
          style={{
            background: isOpen ? "var(--navy)" : "var(--surface)",
            color: isOpen ? "white" : "var(--text-muted)",
          }}
          aria-hidden="true"
        >
          <motion.svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <path
              d="M7 1v12M1 7h12"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </motion.svg>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
            style={{ overflow: "hidden" }}
          >
            <p
              className="pb-6 text-base leading-relaxed max-w-2xl"
              style={{ color: "var(--text-muted)" }}
            >
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-20 lg:py-28"
      aria-label="Perguntas frequentes sobre o CLINIQ"
      style={{ background: "var(--white)" }}
    >
      <div className="max-w-3xl mx-auto px-5 lg:px-10">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-medium px-3 py-1.5 rounded-lg mb-4 border"
            style={{
              color: "var(--teal)",
              background: "var(--teal-soft)",
              borderColor: "rgba(77,182,172,0.25)",
            }}
          >
            FAQ
          </span>
          <h2
            className="text-3xl lg:text-5xl leading-tight tracking-tight font-semibold"
            style={{ color: "var(--navy)" }}
          >
            Perguntas frequentes
          </h2>
          <p
            className="mt-4 text-base max-w-md mx-auto"
            style={{ color: "var(--text-muted)" }}
          >
            Tudo que você precisa saber antes de começar.
          </p>
        </div>

        {/* Accordion */}
        <div role="list">
          {faqs.map((item, i) => (
            <AccordionItem
              key={i}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-sm mb-4" style={{ color: "var(--text-muted)" }}>
            Ainda tem dúvidas?
          </p>
          <a
            href="https://wa.me/5511999999999?text=Tenho%20uma%20d%C3%BAvida%20sobre%20o%20CLINIQ"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 hover:brightness-95 border focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[--navy]"
            style={{
              color: "var(--navy)",
              borderColor: "var(--border)",
              background: "var(--surface)",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M8 1a7 7 0 015.86 10.84L15 15l-3.18-1.12A7 7 0 118 1z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
              <path d="M5.5 7.5c.3.6.78 1.24 1.52 1.73.62.38 1.52.6 1.93.46.3-.1.47-.38.53-.6.06-.24.08-.48-.07-.58-.3-.23-.78-.4-1-.33-.22.07-.38.3-.6.3-.6-.03-1.1-.72-1.52-1.17-.15-.17 0-.4.08-.6.08-.25.24-.7 0-1-.17-.24-.38-.6-.6-.67-.22-.08-.45-.08-.67.07-.23.15-.6.53-.6.99 0 .4.15.88.24.96" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
            </svg>
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
