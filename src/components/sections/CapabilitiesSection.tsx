
import { capabilities } from "../../data/content";

export function CapabilitiesSection() {
  return (
    <section className="bg-white py-16 md:py-20" id="atuacao">
      <div className="mx-auto w-[calc(100%-2.5rem)] max-w-7xl sm:w-[calc(100%-4rem)]">

        {/* Cabeçalho */}
        <div className="mb-9 md:mb-11">
          <div className="mb-5 flex items-center gap-3">
            <span className="text-xs font-medium tracking-wider text-neutral-900">
              02
            </span>

            <span className="text-[10px] tracking-widest text-neutral-500 uppercase">
              O que fazemos
            </span>
          </div>

          <h2
            className="
              font-[Manrope] font-medium
              text-[clamp(2rem,4.2vw,3.5rem)]
              leading-tight
              tracking-[-0.065em]
              text-neutral-900
              lg:whitespace-nowrap
            "
          >
            Da ideia à solução em operação.
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-neutral-500">
            Atuamos em diferentes etapas da construção de produtos e sistemas
            digitais.
          </p>
        </div>

        {/* Lista de capacidades */}
        <div className="w-full border-t border-neutral-200">
          {capabilities.map((item) => (
            <article
              key={item.number}
              data-reveal="mask"
              className="
                grid w-full
                grid-cols-[1.75rem_minmax(0,1fr)_1.125rem]
                items-start gap-3
                border-b border-neutral-200
                py-5
                md:grid-cols-[3.125rem_minmax(0,0.9fr)_minmax(0,1.1fr)]
                md:items-center md:gap-6 md:py-6
              "
            >
              <span className="pt-1 text-[10px] tabular-nums text-neutral-400 md:pt-0 md:text-xs">
                {item.number}
              </span>

              <h3
                className="
                  min-w-0 font-[Manrope]
                  text-base font-semibold
                  tracking-tight
                  text-neutral-900
                  md:col-start-2 md:text-lg
                "
              >
                {item.title}
              </h3>

              <p
                className="
                  col-start-2 min-w-0 max-w-md
                  text-xs leading-relaxed
                  text-neutral-500
                  md:col-start-3 md:text-sm
                "
              >
                {item.description}
              </p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
