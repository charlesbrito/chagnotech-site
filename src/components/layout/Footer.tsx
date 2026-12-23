
import { siteConfig } from "../../app/site-config";
import { Wordmark } from "../ui/Wordmark";

export function Footer() {
  return (
    <footer className="bg-neutral-950 py-12 text-white md:pt-16 md:pb-6">
      <div className="mx-auto w-[calc(100%-2.5rem)] max-w-7xl sm:w-[calc(100%-4rem)]">
        {/* Conteúdo principal */}
        <div className="flex flex-col justify-between gap-10 pb-12 md:flex-row md:pb-16">
          <div>
            <Wordmark light />

            <p className="mt-5 text-xs leading-relaxed text-neutral-500">
              Desenvolvimento de software
              <br />
              com intenção e responsabilidade.
            </p>
          </div>

          {/* Navegação */}
          <nav
            aria-label="Navegação do rodapé"
            className="grid grid-cols-2 content-start gap-x-10 gap-y-4 text-xs text-neutral-400 md:gap-x-12"
          >
            <a
              className="transition-colors duration-300 hover:text-white"
              href="#inicio"
            >
              Início
            </a>

            <a
              className="transition-colors duration-300 hover:text-white"
              href="#produto"
            >
              Produtos
            </a>

            <a
              className="transition-colors duration-300 hover:text-white"
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>

            <a
              className="transition-colors duration-300 hover:text-white"
              href={`mailto:${siteConfig.contactEmail}`}
            >
              E-mail
            </a>
          </nav>
        </div>

        {/* Informações institucionais */}
        <div className="flex flex-col gap-2 border-t border-neutral-800 pt-5 text-[10px] leading-relaxed text-neutral-500 md:flex-row md:justify-between md:gap-5">
          <span>
            © {new Date().getFullYear()} ChagnoTech. Todos os direitos reservados.
          </span>

          <span>
            Brasil · {siteConfig.domain}
          </span>
        </div>
      </div>
    </footer>
  );
}
