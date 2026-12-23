
import { SectionHeading } from "../ui/SectionHeading";

const principles = [
  "Clareza antes da complexidade.",
  "Produto antes de funcionalidades isoladas.",
  "Evolução contínua e sustentável.",
];

export function AboutSection() {
  return (
    <section className="bg-neutral-100 py-20 md:py-28">
      <div className="mx-auto grid w-[calc(100%-2.5rem)] max-w-7xl gap-8 sm:w-[calc(100%-4rem)] md:grid-cols-[0.9fr_1.1fr] md:gap-20">
        {/* Cabeçalho */}
        <SectionHeading
          number="04"
          eyebrow="Nossa abordagem"
          title="Construir bem é pensar além da primeira versão."
        />

        {/* Conteúdo */}
        <div className="md:pt-12">
          <p
            className="text-sm leading-relaxed text-neutral-600"
            data-reveal="mask"
          >
            Cada projeto é tratado como um sistema que precisa fazer sentido
            hoje e continuar evoluindo amanhã. Por isso, valorizamos clareza
            arquitetural, código organizado, simplicidade operacional e
            decisões técnicas conscientes.
          </p>

          {/* Princípios */}
          <div
            className="mt-10 border-t border-neutral-300"
            data-reveal="mask"
          >
            {principles.map((principle, index) => (
              <div
                className="flex items-center gap-5 border-b border-neutral-300 py-4"
                key={principle}
              >
                <span className="text-xs tabular-nums text-neutral-500">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <strong className="text-sm font-semibold text-neutral-900">
                  {principle}
                </strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
