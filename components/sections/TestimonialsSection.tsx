const testimonials = [
  {
    stars: 5,
    text: "O Protocolo 12 Semanas mudou completamente minha rotina. Perdi 8kg e ganhei muito mais disposição. Material objetivo e fácil de seguir.",
    name: "Marcos Rodrigues",
    meta: "Protocolo 12 Semanas",
    initials: "MR",
  },
  {
    stars: 5,
    text: "O Guia de Hipertrofia é denso, bem embasado e prático. Finalmente entendi como estruturar meu treino de forma inteligente.",
    name: "Julia Santos",
    meta: "Guia de Hipertrofia",
    initials: "JS",
  },
  {
    stars: 5,
    text: "Comprei o combo completo e foi o melhor investimento que fiz. Tudo organizado num só lugar e o suporte do Personal Trainer é incrível.",
    name: "Pedro Tavares",
    meta: "Combo Treino + Dieta Elite",
    initials: "PT",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="depoimentos" className="border-t border-white/5">
      <div className="flex items-end justify-between px-16 pt-20 pb-10">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-accent mb-3">Resultados reais</p>
          <h2 className="font-display text-6xl tracking-wide leading-none">
            O QUE DIZEM<br />OS ALUNOS
          </h2>
        </div>
      </div>

      <div
        className="grid border-t border-b border-white/5 mx-16 mb-20"
        style={{ gridTemplateColumns: "repeat(3,1fr)", gap: "1px", background: "rgba(255,255,255,0.07)" }}
      >
        {testimonials.map((t) => (
          <div key={t.name} className="bg-[#0a0a0a] p-9">
            <p className="text-accent tracking-widest text-sm mb-4">{"★".repeat(t.stars)}</p>
            <p className="text-sm text-[#bbb] leading-[1.8] mb-6">"{t.text}"</p>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-accent/12 border border-accent/20 flex items-center justify-center text-xs font-bold text-accent">
                {t.initials}
              </div>
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-[#666]">{t.meta}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
