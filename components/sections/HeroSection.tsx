import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="min-h-screen grid grid-cols-1 md:grid-cols-2 relative overflow-hidden bg-brand-black">
      {/* Foto */}

      {/*   <div className="relative h-[65vw] md:h-screen overflow-hidden">
        <Image
          src="/images/carlos-hero.jpg"
          alt="Personal Trainer"
          fill
          priority
          className="object-cover object-[20%_top]"
        />
        
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-brand-black hidden md:block" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-transparent to-transparent" />
      </div>  */}

      {/* Texto */}
      <div className="flex flex-col justify-center px-8 md:pl-12 md:pr-16 py-12 md:pt-32 relative z-10">
        <span className="flex items-center gap-3 text-xs uppercase tracking-widest text-brand-accent mb-5 font-medium">
          <span className="block w-6 h-px bg-brand-accent" />
          Personal Trainer Certificado
        </span>
        <h1 className="font-display leading-[0.9] mb-2">
          <span className="block text-lg font-body font-normal tracking-widest text-white/40 uppercase mb-2 italic">
            COMECE A
          </span>
          <span className="text-[clamp(4rem,9vw,8.5rem)] block">TREINAR</span>
          <span className="text-[clamp(4rem,9vw,8.5rem)] block">COM UM</span>
          <span className="text-[clamp(4rem,9vw,8.5rem)] block text-brand-accent">
            PLANO PERSONALIZADO
          </span>
        </h1>
        <p className="text-white/50 text-[0.95rem] leading-relaxed max-w-sm mt-4 mb-8">
          Protocolos de treino e nutrição criados para resultados reais.
          E-books, planos personalizados e acompanhamento 100% digital.
        </p>
        <div className="flex gap-4 items-center">
          <a
            href="/#produtos"
            className="bg-brand-accent text-brand-black font-bold text-sm uppercase tracking-widest px-7 py-3.5 hover:bg-[#d4ff3d] transition-all hover:-translate-y-0.5"
          >
            Ver produtos →
          </a>
          <a
            href="/#sobre"
            className="text-white/50 hover:text-white text-sm font-medium transition-colors"
          >
            Conheça o Personal Trainer
          </a>
        </div>
      </div>
    </section>
  );
}
