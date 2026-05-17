import Image from "next/image";

export default function Footer() {
  return (
    <footer
      className="py-12 lg:py-16 border-t"
      aria-label="Rodapé CLINIQ"
      style={{ background: "var(--white)", borderColor: "var(--border)" }}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-10">
          {/* Brand */}
          <div className="max-w-xs">
            <a href="#" aria-label="CLINIQ — página inicial">
              <Image
                src="/cliniq-logo.svg"
                alt="CLINIQ"
                width={140}
                height={47}
                className="h-9 w-auto"
              />
            </a>
            <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Sistema de vendas automatizado exclusivo para clínicas de estética.
              CRM + IA nativa.
            </p>
            <p className="mt-4 text-xs" style={{ color: "var(--text-muted)" }}>
              Sua clínica no piloto automático.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div>
              <p className="font-medium mb-4" style={{ color: "var(--navy)" }}>
                Produto
              </p>
              <ul className="space-y-2.5">
                {["Soluções", "Como funciona", "Planos", "Depoimentos"].map((item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase().replace(/\s/g, "-")}`}
                      className="transition-colors duration-200 hover:text-[--navy]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-medium mb-4" style={{ color: "var(--navy)" }}>
                Recursos
              </p>
              <ul className="space-y-2.5">
                {[
                  "Follow-up IA",
                  "Confirmação automática",
                  "Reputação Google",
                  "Dashboard de conversão",
                ].map((item) => (
                  <li key={item}>
                    <a
                      href="#features"
                      className="transition-colors duration-200 hover:text-[--navy]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-medium mb-4" style={{ color: "var(--navy)" }}>
                Contato
              </p>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href="https://wa.me/5511999999999"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-200 hover:text-[--navy]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:contato@cliniq.com.br"
                    className="transition-colors duration-200 hover:text-[--navy]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    contato@cliniq.com.br
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-10 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t text-xs"
          style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
        >
          <p>© {new Date().getFullYear()} CLINIQ. Todos os direitos reservados.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-[--navy] transition-colors">
              Política de Privacidade
            </a>
            <a href="#" className="hover:text-[--navy] transition-colors">
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
