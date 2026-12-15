import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://sora-juanf4.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "SORA® — Digital Design Studio",
  description:
    "A SORA transforma ideias complexas em produtos digitais, interfaces e experiências claras. Estratégia, UX/UI e desenvolvimento com intenção.",
  openGraph: {
    title: "SORA® — Digital Design Studio",
    description: "We build digital experiences. Design, produto e tecnologia com intenção.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f1f0ec",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
