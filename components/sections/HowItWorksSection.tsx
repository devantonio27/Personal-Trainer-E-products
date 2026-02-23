const steps = [
  { num: "01", title: "ESCOLHA O PRODUTO", desc: "Navegue pelo catálogo e selecione o plano ou e-book que melhor se encaixa no seu objetivo." },
  { num: "02", title: "PAGAMENTO SEGURO", desc: "PIX, cartão de crédito ou débito. Processamento instantâneo via Mercado Pago com total segurança." },
  { num: "03", title: "ACESSO IMEDIATO", desc: "Após a confirmação, você recebe acesso automático à sua área do cliente com todos os materiais." },
  { num: "04", title: "RESULTADOS", desc: "Siga o protocolo, acompanhe sua evolução e, se precisar, entre em contato pelo suporte direto." },
];

const mockItems = [
  { icon: "📘", name: "Guia de Hipertrofia", sub: "PDF · 87 páginas" },
  { icon: "🏋️", name: "Protocolo 12 Semanas", sub: "Planilha · Semana 3/12" },
  { icon: "🥗", name: "Calculadora de Macros", sub: "Planilha Excel" },
];

export default function HowItWorksSection() {
  return (
    <section id="como-funciona" className="grid grid-cols-1 md:grid-cols-2 gap-24 px-16 py-20 border-t border-white/5">
      {/* Steps */}
      <div>
        <p className="text-xs uppercase tracking-[0.18em] text-accent mb-3">Processo simples</p>
        <h2 className="font-display text-6xl tracking-wide leading-none mb-12">
          COMO<br />FUNCIONA
        </h2>
        <div>
          {steps.map((s, i) => (
            <div key={i} className="flex gap-6 py-7 border-t border-white/5 last:border-b">
              <span className="font-display text-5xl text-accent/15 leading-none w-12 shrink-0 pt-0.5">{s.num}</span>
              <div>
                <p className="font-display text-xl tracking-wide mb-1">{s.title}</p>
                <p className="text-sm text-[#888] leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mockup da área do cliente */}
      <div className="flex items-center">
        <div className="w-full bg-[#1a1a1a] border border-white/7 rounded-lg p-8 space-y-4">
          {/* Browser dots */}
          <div className="flex gap-1.5 mb-2">
            {[0,1,2].map((i) => <div key={i} className="w-2.5 h-2.5 rounded-full bg-white/10" />)}
          </div>
          <p className="text-[10px] uppercase tracking-[0.14em] text-[#555] font-semibold">
            Área do cliente — Personal Trainer
          </p>
          {mockItems.map((item) => (
            <div key={item.name} className="flex items-center gap-3 p-3.5 bg-black border border-white/5 rounded-md">
              <div className="w-10 h-10 bg-accent/10 border border-accent/15 rounded-md flex items-center justify-center text-lg shrink-0">
                {item.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{item.name}</p>
                <p className="text-xs text-[#666]">{item.sub}</p>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-accent text-black px-3 py-1.5 shrink-0">
                ⬇ Baixar
              </span>
            </div>
          ))}
          <div className="mt-2 p-4 bg-accent/6 border border-accent/15 rounded-md text-sm text-[#aaa] leading-relaxed">
            ✅ <strong className="text-accent">Pagamento confirmado</strong><br />
            Acesso liberado automaticamente
          </div>
        </div>
      </div>
    </section>
  );
}
