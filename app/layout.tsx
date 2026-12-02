import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/content/site";
import { ScrollProvider } from "@/components/motion/ScrollProvider";
import { TransitionHost } from "@/components/motion/TransitionProvider";
import { UtilityCommandLayer } from "@/components/dev/UtilityCommandLayer";
import { WarpingShaderBackdrop } from "@/components/motion/WarpingShaderBackdrop";
import { Preloader } from "@/components/motion/Preloader";
import { Cursor } from "@/components/motion/Cursor";
import { SkipLink } from "@/components/layout/SkipLink";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const geistMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1a1f1c",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: SITE_CONFIG.defaultTitle,
    template: SITE_CONFIG.titleTemplate,
  },
  description: SITE_CONFIG.description,
  openGraph: {
    type: "website",
    title: SITE_CONFIG.defaultTitle,
    description: SITE_CONFIG.description,
    siteName: SITE_CONFIG.name,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.defaultTitle,
    description: SITE_CONFIG.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${hanken.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <ScrollProvider>
          <WarpingShaderBackdrop />
          <TransitionHost>
            <UtilityCommandLayer>
              <SkipLink />
              <Preloader />
              <Cursor />
              <Header />
              <main id="main-content" className="relative z-10 flex-1">
                {children}
              </main>
              <Footer />
            </UtilityCommandLayer>
          </TransitionHost>
        </ScrollProvider>
      </body>
    </html>
  );
}
