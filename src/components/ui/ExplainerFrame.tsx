import type { AccentToken } from "@/data/schema";
import { accents } from "@/lib/theme";

/**
 * EXPLAINER FRAME — framed technical blueprint panel for animated SVG explainers.
 * Outer chrome adapts cleanly to Light & Dark themes while the inner SVG canvas
 * maintains a deep slate blueprint stage so every vector diagram stays razor-sharp.
 */
export function ExplainerFrame({
  children,
  title,
  caption,
  accent,
  className,
}: {
  children: React.ReactNode;
  title: string;
  caption?: string;
  accent: AccentToken;
  className?: string;
}) {
  const a = accents[accent];
  return (
    <div
      className={`relative w-full min-w-0 max-w-full overflow-hidden rounded-2xl border border-line bg-card shadow-sm ${className ?? ""}`}
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-0.5"
        style={{
          background: `linear-gradient(to right, transparent, ${a.hex}88, transparent)`,
        }}
      />
      <div className="flex items-center justify-between gap-2 border-b border-line bg-subtle/60 px-3.5 py-2.5 sm:px-4">
        <span className="truncate text-xs font-semibold text-ink-main">{title}</span>
        {caption && (
          <span className="hidden truncate text-[11px] text-ink-muted sm:block">
            {caption}
          </span>
        )}
      </div>
      <div className="overflow-x-hidden bg-[#0c1018] px-2.5 py-2.5 sm:px-3 sm:py-3">
        {children}
      </div>
    </div>
  );
}
