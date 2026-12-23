type SectionHeadingProps = {
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
};

export function SectionHeading({
  number,
  eyebrow,
  title,
  description,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className="max-w-175">
      <div className={`flex gap-4.5 text-[10px] font-semibold uppercase tracking-[.16em] ${light ? "text-[#999]" : "text-[#777]"}`}>
        <span className={light ? "text-[#999]" : "text-[#111]"}>{number}</span>
        <span>{eyebrow}</span>
      </div>
      <h2
        className={`mt-7 max-w-142.5 font-[Manrope] text-[clamp(34px,4.3vw,54px)] font-semibold leading-[1.12] tracking-[-.065em] ${light ? "text-white" : "text-[#111]"}`}
        data-reveal="mask"
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5.5 max-w-120 text-[14px] leading-[1.8] ${light ? "text-[#999]" : "text-[#777]"}`}
          data-reveal="mask"
        >
          {description}
        </p>
      )}
    </div>
  );
}