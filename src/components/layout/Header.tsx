
import { useState } from "react";
import { siteConfig } from "../../app/site-config";
import { Wordmark } from "../ui/Wordmark";
import { useSmartHeader } from "../../hook/useSmartHeader";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerVisible = useSmartHeader(100);

  return (
    <header
      className={`
        fixed inset-x-0 top-0 z-50
        h-17.5 border-b border-white/10
        bg-neutral-950/95 text-white
        backdrop-blur-xl
        transition-transform duration-300 ease-out
        md:h-20.5
        ${headerVisible ? "translate-y-0" : "-translate-y-full"}
      `}
    >
      <div className="mx-auto flex h-full w-[calc(100%-2.5rem)] max-w-7xl items-center justify-between m:w-[calc(100%-4rem)]">
        <Wordmark />

        {/* Botão mobile */}
        <button
          className="
            flex flex-col items-center justify-center
            gap-1.5 border-0 bg-transparent p-2
            text-white transition-opacity
            hover:opacity-70
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-white
            md:hidden
          "
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="h-px w-6 bg-current" />
          <span className="h-px w-6 bg-current" />
        </button>

        {/* Navegação */}
        <nav
          id="main-navigation"
          aria-label="Navegação principal"
          className={`
            ${menuOpen ? "flex" : "hidden"}
            absolute inset-x-0 top-17.25
            flex-col items-stretch gap-6
            border-b border-white/10
            bg-neutral-950 px-5 py-7
            text-xs text-neutral-400
            md:static md:flex md:flex-row
            md:items-center md:gap-8
            md:border-0 md:bg-transparent md:p-0
          `}
        >
          {siteConfig.navigation.map((item) => (
            <a
              className="
                transition-colors duration-300
                hover:text-white
                focus-visible:text-white
                focus-visible:outline-none
              "
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}

          <a
            className="
              border border-neutral-600
              px-4 py-3 text-center text-white
              transition-colors duration-300
              hover:bg-white hover:text-black
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-white
            "
            href="#contato"
            onClick={() => setMenuOpen(false)}
          >
            Vamos conversar
          </a>
        </nav>
      </div>
    </header>
  );
}
