import { Inter, JetBrains_Mono } from "next/font/google";
import LocaleHtmlLang from "@/components/LocaleHtmlLang";
import SkipLink from "@/components/SkipLink";
import { ThemeProvider } from "@/components/theme-provider";
import { SKIP_LINK_LABELS } from "@/lib/i18n/chrome-labels";
import { DEFAULT_LOCALE, SITE_URL, normalizeLocale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import "@/app/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const ROOT_LAYOUT_ICONS = {
  icon: [
    { url: "/assets/favicon.svg", type: "image/svg+xml" },
    { url: "/favicon.ico", sizes: "48x48" },
  ],
  shortcut: "/assets/favicon.svg",
  apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
};

const ROOT_LAYOUT_AUTHORS = [{ name: "Muhamad Bagus Pradita Kalifatullah" }];

export function buildRootLayoutMetadata(locale = DEFAULT_LOCALE) {
  const activeLocale = normalizeLocale(locale);
  return {
    metadataBase: new URL(SITE_URL),
    ...buildPageMetadata("home", "/", activeLocale),
    authors: ROOT_LAYOUT_AUTHORS,
    icons: ROOT_LAYOUT_ICONS,
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function RootLayoutShell({ lang = DEFAULT_LOCALE, children }) {
  const activeLocale = normalizeLocale(lang);

  return (
    <html
      lang={activeLocale}
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans" suppressHydrationWarning>
        <LocaleHtmlLang locale={activeLocale} />
        <SkipLink labels={SKIP_LINK_LABELS} />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}