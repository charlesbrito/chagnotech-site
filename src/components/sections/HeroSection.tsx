
export function HeroSection() {
  return (
    <section
      className="relative min-h-162.5 overflow-hidden bg-neutral-950 text-white md:min-h-172.5"
      id="inicio"
    >
      {/* Logo CT - lado direito */}
      <div className="pointer-events-none absolute top-[45%] right-[3%] hidden w-[36%] max-w-107.5 -translate-y-1/2 lg:block">
        <img
          src={`${import.meta.env.BASE_URL}logos/logotipo_hero.png`}
          alt="CT - ChagnoTech"
          className="h-auto w-full object-contain"
        />
      </div>

      <div className="relative z-10 mx-auto w-[calc(100%-2.5rem)] max-w-7xl pt-20 sm:w-[calc(100%-4rem)] md:pt-20">
        {/* Título principal */}
        <h1
          className="
            mt-10 mb-9 max-w-5xl
            font-[Manrope] text-[clamp(2.6875rem,7.1vw,5.5rem)]
            font-semibold leading-tight tracking-[-0.075em]
            md:mt-10 md:mb-12
            lg:max-w-3xl
          "
          data-hero-enter
        >
          Tecnologia que transforma ideias.
          <br />

          <span className="text-neutral-500">
            Soluções com propósito.
          </span>
        </h1>

        {/* Descrição e chamada para ação */}
        <div className="flex max-w-5xl flex-col items-start justify-between gap-4 md:flex-row md:items-end md:gap-10">
          <p
            className="max-w-md text-sm leading-relaxed text-neutral-400 md:text-base"
            data-hero-enter
          >
            Criamos produtos digitais e sistemas personalizados
            para resolver problemas reais e transformar ideias
            em soluções funcionais.
          </p>

          <a
            className="
              whitespace-nowrap border-b border-neutral-500
              pb-2.5 text-xs text-white
              transition-colors duration-300
              hover:border-white
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-white
            "
            href="#produto"
            data-hero-enter
          >
            Conheça nossas soluções
          </a>
        </div>

        {/* Identificação da seção */}
        <div className="mt-14 flex max-w-5xl justify-between border-t border-neutral-800 pt-4 text-[10px] tracking-widest text-neutral-500 md:mt-20">
          <span>CHAGNOTECH</span>
          <span>01 — 06</span>
        </div>
      </div>
    </section>
  );
}
