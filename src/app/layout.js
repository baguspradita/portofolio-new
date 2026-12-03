import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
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
  title: "Bagus Pradita | Backend & Frontend Developer",
  description:
    "Portfolio of Muhamad Bagus Pradita Kalifatullah, a Backend & Frontend Developer building functional, responsive web applications with Laravel, Express.js, React, and SQL.",
  authors: [{ name: "Muhamad Bagus Pradita Kalifatullah" }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Muhamad Bagus Pradita Kalifatullah | Portfolio",
    description:
      "Backend & Frontend Developer building functional, responsive web applications with reliable backend architecture and clear user interfaces.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Muhamad Bagus Pradita Kalifatullah | Portfolio",
    description:
      "Backend & Frontend Developer building functional, responsive web applications with reliable backend architecture and clear user interfaces.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans" suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:outline-2 focus:outline-offset-2 focus:outline-ring"
        >
          Skip to main content
        </a>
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