
import { SectionHeading } from "../ui/SectionHeading";

export function ManifestoSection() {
  return (
    <section
      className="bg-neutral-200 py-20 md:pt-24 md:pb-20"
      id="empresa"
    >
      <div className="mx-auto grid w-[calc(100%-2.5rem)] max-w-7xl gap-8 sm:w-[calc(100%-4rem)] md:grid-cols-[0.9fr_1.1fr] md:gap-20">

        {/* Cabeçalho */}
        <SectionHeading
          number="01"
          eyebrow="A empresa"
          title="Toda solução começa pela compreensão de um problema."
        />

        {/* Conteúdo */}
        <div className="max-w-xl md:pt-12">
          <p
            className="mb-6 font-[Manrope] text-[clamp(1.25rem,2vw,1.5rem)] font-medium leading-snug tracking-tight text-neutral-900"
            data-reveal="mask"
          >
            Tecnologia relevante vai além do código. Ela nasce da
            capacidade de entender necessidades, questionar caminhos
            e transformar ideias em respostas concretas.
          </p>

          <p
            className="text-sm leading-relaxed text-neutral-600"
            data-reveal="mask"
          >
            A ChagnoTech é uma iniciativa independente de tecnologia
            e desenvolvimento de software. Criamos produtos digitais
            e sistemas personalizados, unindo visão de produto,
            engenharia e atenção às necessidades de quem utiliza
            cada solução.
          </p>
        </div>
      </div>
    </section>
  );
}
