type WordmarkProps = {
  light?: boolean;
};

export function Wordmark({ light = false }: WordmarkProps) {
  return (
    <a
      className="whitespace-nowrap font-[Manrope] text-[19px] font-extrabold tracking-[-.08em] text-white"
      href="#inicio"
      aria-label="ChagnoTech — início"
    >
      CHAGNOTECH<span className={light ? "text-[#888]" : "text-[#888]"}>.</span>
    </a>
  );
}