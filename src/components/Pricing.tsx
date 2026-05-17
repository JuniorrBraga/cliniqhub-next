"use client";

import { motion, type Variants } from "framer-motion";

const plans = [
  {
    name: "Essencial",
    price: "R$797",
    setup: "R$1.500 setup",
    period: "/mês",
    description: "Para clínicas que querem começar a automatizar captação e conversão.",
    highlight: false,
    features: [
      "Site two-step com SEO local",
      "Calendário CRM embutido",
      "IA de follow-up no WhatsApp",
      "Confirmação automática de consultas",
      "Pipeline de leads básico",
    ],
    cta: "Começar com Essencial",
  },
  {
    name: "Crescimento",
    price: "R$1.497",
    setup: "R$2.500 setup",
    period: "/mês",
    description:
      "O plano mais escolhido. Inclui reputação automática e dados de conversão avançados.",
    highlight: true,
    badge: "Mais vendido",
    features: [
      "Tudo do Essencial",
      "IA listener de reagendamento",
      "Filtro de avaliação pós-atendimento",
      "IA respondendo Google My Business",
      "Dashboard de conversão por etapa",
      "Evento de conversão Meta CAPI",
    ],
    cta: "Começar com Crescimento",
    mrr: "10 clientes = R$14.970 MRR",
  },
  {
    name: "Autoridade",
    price: "R$2.197",
    setup: "R$3.500 setup",
    period: "/mês",
    description:
      "Para clínicas que querem dominar o mercado local com inteligência de dados completa.",
    highlight: false,
    features: [
      "Tudo do Crescimento",
      "Relatórios executivos mensais",
      "Estratégia de conteúdo mensal",
      "Suporte prioritário dedicado",
      "Reunião de performance mensal",
      "Onboarding white-glove",
    ],
    cta: "Falar sobre Autoridade",
  },
];

const plansContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const planVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="py-20 lg:py-28"
      aria-label="Planos e preços CLINIQ"
      style={{ background: "var(--white)" }}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        {/* Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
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
            Planos e preços
          </span>
          <h2
            className="text-3xl lg:text-5xl leading-tight tracking-tight font-semibold mb-4"
            style={{ color: "var(--navy)" }}
          >
            Invista no crescimento
            <br />
            da sua clínica.
          </h2>
          <p className="text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
            Sem contrato de fidelidade. Cancel quando quiser. Setup pago uma única vez.
          </p>
        </motion.div>

        {/* Plans Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
          variants={plansContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              variants={planVariants}
              className={`relative rounded-2xl p-7 lg:p-8 flex flex-col justify-between transition-shadow duration-300 hover:shadow-xl ${
                plan.highlight
                  ? "shadow-2xl ring-1 ring-teal/20"
                  : "border"
              }`}
              style={{
                background: plan.highlight ? "var(--navy)" : "var(--surface)",
                borderColor: plan.highlight ? undefined : "var(--border)",
                ...(plan.highlight
                  ? { boxShadow: "0 25px 60px -15px rgba(15,46,74,0.35), 0 0 0 1px rgba(77,182,172,0.2)" }
                  : {}),
              }}
            >
              {plan.badge && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-medium"
                  style={{ background: "var(--teal)", color: "var(--navy)" }}
                >
                  {plan.badge}
                </div>
              )}

              <div>
                {/* Plan name */}
                <h3
                  className="text-sm font-medium mb-4"
                  style={{ color: plan.highlight ? "rgba(255,255,255,0.6)" : "var(--text-muted)" }}
                >
                  {plan.name}
                </h3>

                {/* Price */}
                <div className="mb-1">
                  <span
                    className="text-4xl lg:text-5xl tracking-tight font-semibold"
                    style={{ color: plan.highlight ? "var(--white)" : "var(--navy)" }}
                  >
                    {plan.price}
                  </span>
                  <span
                    className="text-base ml-1"
                    style={{ color: plan.highlight ? "rgba(255,255,255,0.5)" : "var(--text-muted)" }}
                  >
                    {plan.period}
                  </span>
                </div>
                <p
                  className="text-xs mb-1"
                  style={{ color: plan.highlight ? "rgba(255,255,255,0.4)" : "var(--text-muted)" }}
                >
                  + {plan.setup}
                </p>

                <p
                  className="text-sm leading-relaxed mt-4 mb-6"
                  style={{ color: plan.highlight ? "rgba(255,255,255,0.65)" : "var(--text-muted)" }}
                >
                  {plan.description}
                </p>

                {/* MRR note */}
                {plan.mrr && (
                  <div
                    className="rounded-xl p-3 mb-6 text-xs"
                    style={{
                      background: "rgba(77,182,172,0.12)",
                      color: "var(--teal)",
                      border: "1px solid rgba(77,182,172,0.2)",
                    }}
                  >
                    {plan.mrr}
                  </div>
                )}

                {/* Features */}
                <ul className="space-y-3">
                  {plan.features.map((f, fi) => (
                    <li key={fi} className="flex items-start gap-3 text-sm">
                      <svg
                        className="shrink-0 mt-0.5"
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          cx="8"
                          cy="8"
                          r="7"
                          fill={plan.highlight ? "rgba(77,182,172,0.2)" : "var(--teal-soft)"}
                        />
                        <path
                          d="M5 8l2 2 4-4"
                          stroke="var(--teal)"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span
                        style={{ color: plan.highlight ? "rgba(255,255,255,0.8)" : "var(--navy)" }}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <a
                href="#contact"
                className={`mt-8 block w-full text-center px-6 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                  plan.highlight
                    ? "hover:brightness-105 focus:ring-[--teal]"
                    : "hover:brightness-95 focus:ring-[--navy] border"
                }`}
                style={
                  plan.highlight
                    ? { background: "var(--teal)", color: "var(--navy)" }
                    : {
                        background: "transparent",
                        color: "var(--navy)",
                        borderColor: "var(--border)",
                      }
                }
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom note */}
        <p
          className="text-center text-sm mt-8"
          style={{ color: "var(--text-muted)" }}
        >
          Todos os planos incluem onboarding em 72h e suporte via WhatsApp.
          <br className="hidden lg:block" />
          Projeção de R$179.640 em receita anual com 10 clientes no Crescimento.
        </p>
      </div>
    </section>
  );
}
