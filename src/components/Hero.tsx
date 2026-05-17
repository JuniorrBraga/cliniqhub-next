"use client";

export default function Hero() {
  return (
    <section
      className="relative pt-28 lg:pt-36 pb-0 overflow-hidden"
      aria-label="Apresentação CLINIQ"
      style={{ background: "var(--white)" }}
    >
      <div className="max-w-5xl mx-auto px-5 lg:px-10 text-center">
        {/* Badge */}
        <div className="flex justify-center mb-8">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium border"
            style={{
              background: "var(--teal-soft)",
              borderColor: "rgba(77,182,172,0.3)",
              color: "var(--navy)",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse-teal"
              style={{ background: "var(--teal)" }}
            />
            CRM + IA — Sistema exclusivo para estética
          </div>
        </div>

        {/* Headline */}
        <h1
          className="text-5xl md:text-6xl lg:text-[76px] xl:text-[88px] leading-[0.95] tracking-tight font-semibold mb-7 animate-clip-in"
          style={{ color: "var(--navy)" }}
        >
          Sua clínica no
          <br />
          <span className="relative inline-block">
            piloto automático
            <svg
              className="absolute -bottom-2 left-0 w-full pointer-events-none"
              viewBox="0 0 400 10"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0 5 Q 200 10 400 5"
                stroke="#4DB6AC"
                strokeWidth="3"
                fill="none"
                opacity="0.5"
              />
            </svg>
          </span>
          .
        </h1>

        {/* Sub */}
        <p
          className="text-lg lg:text-xl leading-relaxed max-w-[560px] mx-auto mb-10 animate-fade-up delay-200"
          style={{ color: "var(--text-muted)" }}
        >
          Sistema de vendas automatizado com IA nativa — capta leads, faz
          follow-up no WhatsApp, reduz no-show e cuida da sua reputação no
          Google. Você só atende.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6 animate-fade-up delay-300">
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-base font-medium text-white transition-all duration-200 hover:brightness-110 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[--teal] shadow-lg"
            style={{ background: "var(--navy)" }}
          >
            {/* WhatsApp icon */}
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M9 1a8 8 0 016.71 12.37L17 17l-3.67-1.27A8 8 0 119 1z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
              <path d="M6.5 8.5c.35.7.9 1.42 1.75 2 .7.44 1.75.7 2.2.53.35-.12.55-.44.6-.7.07-.27.1-.54-.08-.65-.35-.27-.9-.45-1.15-.37-.25.08-.43.35-.7.35-.7-.03-1.26-.83-1.76-1.35-.17-.2 0-.46.1-.7.1-.28.27-.8 0-1.15-.2-.28-.44-.68-.7-.77-.26-.1-.52-.1-.78.08-.27.18-.7.62-.7 1.14 0 .46.17 1.02.28 1.1L6.5 8.5z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
            Quero ver uma demo
          </a>
          <a
            href="#pricing"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-base font-medium transition-all duration-200 border hover:border-[--navy] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[--navy]"
            style={{
              color: "var(--navy)",
              borderColor: "var(--border)",
              background: "transparent",
            }}
          >
            Ver planos e preços
          </a>
        </div>

        {/* Trust line */}
        <p
          className="text-sm animate-fade-up delay-400 mb-16"
          style={{ color: "var(--text-muted)" }}
        >
          Onboarding em 72h · Sem fidelidade · +47 clínicas ativas
        </p>
      </div>

      {/* Dashboard mockup — slightly cropped at bottom to invite scroll */}
      <div
        className="relative mx-auto animate-fade-up delay-500"
        style={{ maxWidth: "1100px", padding: "0 20px" }}
      >
        {/* Glow behind mockup */}
        <div
          className="absolute inset-x-0 -top-10 h-40 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 100% at 50% 0%, rgba(77,182,172,0.12), transparent)",
          }}
          aria-hidden="true"
        />

        {/* Browser chrome */}
        <div
          className="rounded-t-2xl overflow-hidden shadow-2xl border border-b-0"
          style={{
            borderColor: "var(--border)",
            boxShadow:
              "0 40px 80px -20px rgba(15,46,74,0.18), 0 0 0 1px rgba(15,46,74,0.06)",
          }}
        >
          {/* Browser bar */}
          <div
            className="flex items-center gap-5 px-5 h-11 border-b"
            style={{ background: "#F0F4F8", borderColor: "var(--border)" }}
          >
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            {/* URL bar */}
            <div
              className="flex-1 max-w-xs mx-auto h-6 rounded-md flex items-center justify-center gap-1.5 text-[11px]"
              style={{ background: "rgba(255,255,255,0.8)", color: "var(--text-muted)" }}
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                <rect x="1" y="2" width="8" height="7" rx="1.5" stroke="currentColor" strokeWidth="1"/>
                <path d="M3 2V1.5a2 2 0 014 0V2" stroke="currentColor" strokeWidth="1"/>
              </svg>
              cliniq.com.br/dashboard
            </div>
          </div>

          {/* Dashboard body */}
          <div
            style={{ background: "var(--surface)" }}
            className="p-4 lg:p-6"
          >
            {/* Top nav mockup */}
            <div
              className="flex items-center gap-4 mb-5 pb-4 border-b"
              style={{ borderColor: "var(--border)" }}
            >
              <div
                className="w-7 h-7 rounded-lg shrink-0"
                style={{ background: "var(--navy)" }}
              />
              <div className="flex gap-3 flex-1">
                {["Dashboard", "Leads", "Conversas", "Agendamentos", "Reputação"].map((item) => (
                  <span
                    key={item}
                    className="text-xs px-3 py-1 rounded-lg hidden sm:block"
                    style={{
                      background: item === "Dashboard" ? "var(--navy)" : "transparent",
                      color: item === "Dashboard" ? "white" : "var(--text-muted)",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div
                className="w-7 h-7 rounded-full shrink-0"
                style={{ background: "var(--teal)", opacity: 0.6 }}
              />
            </div>

            {/* Main grid */}
            <div className="grid grid-cols-12 gap-4">
              {/* Left sidebar */}
              <div className="col-span-2 hidden lg:flex flex-col gap-2">
                {["Pipeline", "Follow-up", "Agendados", "Confirmados", "Google ★", "Meta CAPI"].map((item, i) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs"
                    style={{
                      background: i === 0 ? "rgba(77,182,172,0.1)" : "transparent",
                      color: i === 0 ? "var(--teal)" : "var(--text-muted)",
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ background: i === 0 ? "var(--teal)" : "var(--border)" }}
                    />
                    {item}
                  </div>
                ))}
              </div>

              {/* Main content */}
              <div className="col-span-12 lg:col-span-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
                {/* KPI cards */}
                {[
                  { label: "Leads esta semana", val: "38", delta: "+12%", color: "var(--teal)" },
                  { label: "Agendamentos", val: "24", delta: "+8%", color: "#3B82F6" },
                  { label: "Tx. confirmação", val: "91%", delta: "+6pp", color: "#8B5CF6" },
                  { label: "Nota Google", val: "4.9★", delta: "+0.3", color: "#F59E0B" },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-xl p-4 border"
                    style={{ background: "var(--white)", borderColor: "var(--border)" }}
                  >
                    <p className="text-[10px] mb-2" style={{ color: "var(--text-muted)" }}>
                      {kpi.label}
                    </p>
                    <p
                      className="text-2xl tracking-tight"
                      style={{ color: "var(--navy)" }}
                    >
                      {kpi.val}
                    </p>
                    <p className="text-[10px] mt-1" style={{ color: kpi.color }}>
                      {kpi.delta} vs semana ant.
                    </p>
                  </div>
                ))}

                {/* Pipeline bar chart */}
                <div
                  className="col-span-2 rounded-xl p-4 border"
                  style={{ background: "var(--white)", borderColor: "var(--border)" }}
                >
                  <p className="text-xs font-medium mb-3" style={{ color: "var(--navy)" }}>
                    Pipeline de conversão
                  </p>
                  <div className="space-y-2.5">
                    {[
                      { label: "Leads capturados", val: 38, w: "100%", color: "var(--navy)" },
                      { label: "Follow-up enviado", val: 29, w: "76%", color: "var(--navy-mid)" },
                      { label: "Agendados", val: 24, w: "63%", color: "var(--teal)" },
                      { label: "Confirmados", val: 22, w: "58%", color: "#38A89D" },
                    ].map((bar) => (
                      <div key={bar.label} className="flex items-center gap-3">
                        <p className="text-[10px] w-28 shrink-0" style={{ color: "var(--text-muted)" }}>
                          {bar.label}
                        </p>
                        <div className="flex-1 h-1.5 rounded-full" style={{ background: "var(--surface)" }}>
                          <div
                            className="h-full rounded-full"
                            style={{ width: bar.w, background: bar.color }}
                          />
                        </div>
                        <p className="text-[10px] w-4 text-right" style={{ color: "var(--navy)" }}>
                          {bar.val}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* WhatsApp IA feed */}
                <div
                  className="col-span-2 rounded-xl p-4 border"
                  style={{ background: "var(--white)", borderColor: "var(--border)" }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-medium" style={{ color: "var(--navy)" }}>
                      IA em ação — WhatsApp
                    </p>
                    <span
                      className="text-[9px] px-2 py-0.5 rounded-full"
                      style={{ background: "var(--teal-soft)", color: "var(--teal)" }}
                    >
                      Ao vivo
                    </span>
                  </div>
                  <div className="space-y-2">
                    {[
                      { msg: "Follow-up enviado → Ana Lima", time: "2min", status: "Enviado" },
                      { msg: "Consulta confirmada → Pedro Santos", time: "8min", status: "Confirmado" },
                      { msg: "Review Google respondido → 5★", time: "14min", status: "Respondido" },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2.5 py-1.5 border-b last:border-0"
                        style={{ borderColor: "var(--surface)" }}
                      >
                        <div
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ background: "var(--teal)" }}
                        />
                        <p className="text-[11px] flex-1 truncate" style={{ color: "var(--navy)" }}>
                          {item.msg}
                        </p>
                        <span
                          className="text-[9px] px-2 py-0.5 rounded shrink-0"
                          style={{
                            background: "var(--teal-soft)",
                            color: "var(--teal)",
                          }}
                        >
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom fade to invite scroll */}
        <div
          className="h-24 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, transparent, var(--white))",
            marginTop: "-1px",
          }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
