
import { siteConfig } from "../../app/site-config";
import { SectionHeading } from "../ui/SectionHeading";

export function ContactSection() {
  return (
    <section className="bg-white py-20 md:py-28" id="contato">
      <div className="mx-auto grid w-[calc(100%-2.5rem)] max-w-7xl items-end gap-9 sm:w-[calc(100%-4rem)] md:grid-cols-2 md:gap-x-20 md:gap-y-8">
        {/* Cabeçalho */}
        <div className="md:row-span-2">
          <SectionHeading
            number="05"
            eyebrow="Contato"
            title="Toda solução começa com uma conversa."
            description="Tem um desafio, uma ideia ou uma oportunidade de desenvolver algo relevante? Vamos conversar."
          />
        </div>

        {/* E-mail */}
        <a
          className="
            flex items-center justify-between gap-4
            border-b border-neutral-900 pb-4
            font-[Manrope] text-xl font-medium
            tracking-tight
            transition-colors duration-300
            hover:text-neutral-500
            sm:text-[clamp(1.125rem,2.5vw,1.6875rem)]
          "
          data-reveal="mask"
          href={`mailto:${siteConfig.contactEmail}`}
        >
          <span className="break-all">{siteConfig.contactEmail}</span>

        </a>

        {/* Informações complementares */}
        <p className="m-0 text-xs text-neutral-500">
          Desenvolvimento de software · Produtos digitais · Brasil
        </p>
      </div>
    </section>
  );
}
