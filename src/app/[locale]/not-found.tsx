import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LogoMark } from "@/components/layout/LogoMark";

/**
 * 404 INSIDE A LOCALE — clean editorial not-found state for Light & Dark themes.
 */
export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <div className="relative flex min-h-[70svh] flex-col items-center justify-center gap-5 px-4 text-center">
      <LogoMark className="size-12" />
      <p className="font-mono text-5xl font-extrabold text-brand tabular-nums">404</p>
      <h1 className="font-editorial text-2xl font-bold text-ink-main sm:text-3xl">
        {t("title")}
      </h1>
      <p className="max-w-md text-sm leading-relaxed text-ink-body">{t("subtitle")}</p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-95"
      >
        {t("cta")}
      </Link>
    </div>
  );
}
