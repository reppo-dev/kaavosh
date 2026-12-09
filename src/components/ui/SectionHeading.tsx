import { Reveal } from "@/components/motion/Reveal";

/**
 * SECTION HEADING — quiet editorial kicker + editorial serif/Vazirmatn title + subtitle.
 * Consumed by: landing sections and inner pages.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
}) {
  return (
    <div
      className={`flex flex-col gap-2.5 ${
        align === "center" ? "items-center text-center" : "items-start text-start"
      }`}
    >
      <Reveal>
        <p className="text-xs font-semibold tracking-wide text-brand">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="font-editorial max-w-3xl break-words text-2xl font-bold leading-[1.25] tracking-tight text-ink-main sm:text-4xl">
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.12}>
          <p className="max-w-2xl text-sm leading-relaxed text-ink-body sm:text-base">
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
