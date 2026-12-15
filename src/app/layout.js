import { Inter, JetBrains_Mono } from "next/font/google";
import LocaleHtmlLang from "@/components/LocaleHtmlLang";
import SkipLink from "@/components/SkipLink";
import { ThemeProvider } from "@/components/theme-provider";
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
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang={DEFAULT_LOCALE}
      className={`${inter.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans" suppressHydrationWarning>
        <LocaleHtmlLang />
        <SkipLink />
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