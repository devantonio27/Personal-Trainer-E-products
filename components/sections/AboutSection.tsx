import Image from "next/image";

const creds = [
  "✓ CREF Ativo",
  "✓ Especialista em Hipertrofia",
  "✓ Nutrição Esportiva",
  "✓ +8 Anos de Experiência",
];

export default function AboutSection() {
  return (
    <section id="sobre" className="grid grid-cols-1 md:grid-cols-2 gap-24 px-16 py-20 border-t border-white/5">
      {/* Foto */}
      <div className="relative rounded-sm overflow-hidden h-[520px]">
        <Image
          src="/carlos-lessa.jpg"
          alt="Personal Trainer"
          fill
          className="object-cover object-[20%_top] grayscale-[20%] hover:grayscale-0 transition-all duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-7 left-7 z-10">
          <p className="font-display text-4xl leading-tight tracking-wide">
            PERSONAL<br /><span className="text-accent">TRAINER</span>
          </p>
          <p className="text-xs uppercase tracking-widest text-white/50 mt-1">Personal Trainer · CREF 000000</p>
        </div>
      </div>

      {/* Texto */}
      <div className="flex flex-col justify-center">
        <p className="text-xs uppercase tracking-[0.18em] text-accent mb-3">Quem é o Personal Trainer</p>
        <h2 className="font-display text-5xl tracking-wide leading-none mb-7">
          RESULTADOS<br />SÃO A MINHA<br />ASSINATURA
        </h2>
        <p className="text-[#999] text-base leading-[1.85] mb-4">
          Com mais de 8 anos de experiência, o Personal Trainer é certificado e especializado em hipertrofia, emagrecimento e recomposição corporal.
        </p>
        <p className="text-[#999] text-base leading-[1.85]">
          Seus métodos combinam ciência do treinamento com praticidade do dia a dia — protocolos que funcionam mesmo para quem tem agenda cheia. Mais de 1.200 alunos já transformaram seus corpos com suas metodologias.
        </p>
        <div className="flex flex-wrap gap-2 mt-8">
          {creds.map((c) => (
            <span
              key={c}
              className="px-3 py-1.5 bg-accent/7 border border-accent/20 text-accent text-xs uppercase tracking-widest font-medium"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
