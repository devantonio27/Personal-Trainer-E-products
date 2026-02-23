export default function CtaSection() {
  return (
    <section className="mx-16 mb-20 bg-accent rounded-lg px-16 py-20 flex items-center justify-between gap-8">
      <h2
        className="font-display text-black leading-none tracking-wide"
        style={{ fontSize: "clamp(2.2rem,4vw,3.5rem)" }}
      >
        PRONTO PARA TRANSFORMAR
        <br />
        SEU TREINO COM O PERSONAL?
      </h2>
      <div className="flex flex-col gap-3 items-start shrink-0">
        <a
          href="#produtos"
          className="bg-black text-white font-bold text-sm uppercase tracking-widest px-8 py-4 hover:bg-[#1a1a1a] transition-colors"
        >
          Ver produtos →
        </a>
        <p className="text-xs text-black/40">
          Acesso imediato · Pagamento seguro
        </p>
      </div>
    </section>
  );
}
