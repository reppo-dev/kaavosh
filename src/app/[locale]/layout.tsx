import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import {
  Fraunces,
  Geist_Mono,
  Plus_Jakarta_Sans,
  Vazirmatn,
} from "next/font/google";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { dirFor } from "@/lib/theme";
import { site } from "@/data/site";
import { ThemeProvider, themeInitScript } from "@/components/layout/ThemeProvider";
import { AppShell } from "@/components/layout/AppShell";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import "../globals.css";

/**
 * LOCALE ROOT LAYOUT — sets language, direction (RTL for fa), editorial font stack,
 * dual Light/Dark ThemeProvider (zero-FOUC), and the dual-mode AppShell.
 */

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-vazir",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono-custom",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = locale === "fa" ? "fa" : "en";
  return {
    title: {
      default: `${site.name[loc]} — ${site.tagline[loc]}`,
      template: "%s · Kaavosh",
    },
    description: site.description[loc],
    keywords: [
      "kaavosh",
      "کاوش",
      "knowledge atlas",
      "glossary",
      "learning paths",
      "interview questions",
    ],
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      dir={dirFor(locale)}
      className={`${vazirmatn.variable} ${jakarta.variable} ${fraunces.variable} ${mono.variable} h-full overflow-x-clip antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col overflow-x-clip bg-canvas text-ink-main">
        <NextIntlClientProvider>
          <ThemeProvider>
            <ScrollProgress />
            <AppShell>{children}</AppShell>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
