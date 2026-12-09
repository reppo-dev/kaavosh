import { useTranslations } from "next-intl";
import { BookOpen, MessagesSquare, Route, Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";

/**
 * FOUR PILLARS SECTION — explains the universal four-pillar architecture
 * shared by Programming today and every upcoming domain tomorrow.
 */
export function FourPillarsSection() {
  const t = useTranslations("landing.pillars");

  const pillars = [
    {
      href: "/glossary",
      icon: BookOpen,
      title: t("p1Title"),
      desc: t("p1Desc"),
    },
    {
      href: "/paths",
      icon: Route,
      title: t("p2Title"),
      desc: t("p2Desc"),
    },
    {
      href: "/interview",
      icon: MessagesSquare,
      title: t("p3Title"),
      desc: t("p3Desc"),
    },
    {
      href: "/explainers",
      icon: Sparkles,
      title: t("p4Title"),
      desc: t("p4Desc"),
    },
  ];

  return (
    <section className="border-b border-line bg-canvas py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-brand">{t("eyebrow")}</p>
          <h2 className="font-editorial mt-2 text-balance text-2xl font-extrabold tracking-tight text-ink-main sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            {t("subtitle")}
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <Link
                key={p.href}
                href={p.href}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-card p-6 transition hover:border-line-strong"
              >
                <div>
                  <Icon className="size-5 text-brand" />
                  <h3 className="mt-4 text-base font-bold text-ink-main group-hover:text-brand">
                    {p.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {p.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
