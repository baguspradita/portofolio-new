import { Inter, JetBrains_Mono } from "next/font/google";
import LocaleHtmlLang from "@/components/LocaleHtmlLang";
import SkipLink from "@/components/SkipLink";
import { ThemeProvider } from "@/components/theme-provider";
import { SKIP_LINK_LABELS } from "@/lib/i18n/chrome-labels";
import { DEFAULT_LOCALE, SITE_URL } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import "./globals.css";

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

export const metadata = {
  metadataBase: new URL(SITE_URL),
  ...buildPageMetadata("home", "/", DEFAULT_LOCALE),
  authors: [{ name: "Muhamad Bagus Pradita Kalifatullah" }],
  icons: {
    icon: [
      { url: "/assets/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "48x48" },
    ],
    shortcut: "/assets/favicon.svg",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang={DEFAULT_LOCALE}
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans" suppressHydrationWarning>
        <LocaleHtmlLang />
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