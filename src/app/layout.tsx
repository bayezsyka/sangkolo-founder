import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Newsreader } from "next/font/google";
import type { ReactNode } from "react";
import { ICON_FOUNDER, NAMA_SINGKAT_FOUNDER, URL_SITUS } from "@/lib/seo";
import "./tema.css";
import "./tata-letak-founder.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL(URL_SITUS),
  title: `Profil ${NAMA_SINGKAT_FOUNDER}`,
  applicationName: NAMA_SINGKAT_FOUNDER,
  icons: {
    shortcut: "/favicon.ico",
    icon: [
      {
        url: "/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
      ...ICON_FOUNDER.map(({ src, sizes, type }) => ({
        url: src,
        sizes,
        type,
      })),
    ],
    apple: {
      url: "/images/logo-founder-apple.png",
      sizes: "180x180",
      type: "image/png",
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="id"
      className={`${instrumentSans.variable} ${newsreader.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
