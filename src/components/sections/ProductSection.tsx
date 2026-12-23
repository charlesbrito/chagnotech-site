
import { siteConfig } from "../../app/site-config";
import { product } from "../../data/content";
import { SectionHeading } from "../ui/SectionHeading";

function ProductVisual() {
  return (
    <div
      className="
        group flex flex-col
        border border-neutral-800
        bg-neutral-950 p-3
        transition-colors duration-500
        hover:border-neutral-600
        md:p-5
      "
      aria-label="Interface do ChagnoAnalytics"
      data-reveal="mask"
    >
      {/* Identificação */}
      <div className="flex items-center justify-between gap-2 text-[10px] tracking-wider text-neutral-500">
        <span>CHAGNOANALYTICS</span>

        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-neutral-400" />
          PRODUTO EM OPERAÇÃO
        </span>
      </div>

      {/* Imagem do produto */}
      <div className="my-5 flex aspect-video w-full items-center justify-center overflow-hidden bg-neutral-900">
        <img
          src={`${import.meta.env.BASE_URL}logos/chagno_analytics.png`}
          alt="ChagnoAnalytics: plataforma de visualização geográfica de obras, contratos e infraestrutura municipal"
          className="
            block h-full w-full
            object-contain object-center
            transition-transform duration-700
            group-hover:scale-[1.01]
          "
          loading="lazy"
        />
      </div>

      {/* Rodapé */}
      <div className="flex justify-between gap-2 text-[10px] tracking-wider text-neutral-500">
        <span>INFORMAÇÃO PÚBLICA</span>
        <span>MAPA · DADOS · CONTEXTO</span>
      </div>
    </div>
  );
}

export function ProductSection() {
  return (
    <section
      className="bg-neutral-950 py-20 text-white md:py-28"
      id="produto"
    >
      <div className="mx-auto w-[calc(100%-2.5rem)] max-w-7xl sm:w-[calc(100%-4rem)]">

        {/* Cabeçalho */}
        <div className="mb-9 md:mb-12">
          <SectionHeading
            number="03"
            eyebrow="Produto em destaque"
            title="Ideias que saem do conceito e ganham aplicação."
            description="Desenvolvemos produtos próprios para explorar possibilidades da tecnologia e demonstrar como dados, engenharia e experiência de uso podem trabalhar juntos."
            light
          />
        </div>

        {/* Apresentação do produto */}
        <div className="grid items-center gap-9 md:grid-cols-[1.15fr_0.85fr] md:gap-16">
          <ProductVisual />

          <div data-reveal="mask">

            {/* Identificação */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] font-semibold tracking-widest text-neutral-500">
              <span>{product.eyebrow}</span>
              <span>{product.status}</span>
            </div>

            {/* Nome */}
            <h3 className="mb-2 mt-6 font-[Manrope] text-[clamp(2.125rem,4vw,3rem)] font-bold leading-tight tracking-[-0.07em]">
              {product.name}
            </h3>

            <p className="text-sm text-neutral-300">
              {product.category}
            </p>

            {/* Descrição */}
            <p className="my-6 text-sm leading-relaxed text-neutral-400">
              {product.description}
            </p>

            {/* Funcionalidades */}
            <ul className="mb-8 border-t border-neutral-800">
              {product.features.map((feature, index) => (
                <li
                  className="
                    flex items-center gap-3
                    border-b border-neutral-800
                    py-3 text-xs text-neutral-300
                  "
                  key={feature}
                >
                  <span className="text-[10px] tabular-nums text-neutral-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            {/* Ação */}
            <a
              className="
                group inline-flex min-h-12
                items-center justify-between gap-8
                bg-white px-5 py-4
                text-xs font-semibold text-black
                transition-colors duration-300
                hover:bg-neutral-200
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-white
              "
              href={siteConfig.analyticsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Explorar o ChagnoAnalytics
            </a>

            {/* Nota institucional */}
            <p className="mt-5 max-w-sm text-[10px] leading-relaxed text-neutral-500">
              Produto independente desenvolvido pela ChagnoTech.
              Não constitui canal oficial de comunicação de órgão público.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
