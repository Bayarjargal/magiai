import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Magic AI Marketing — AI digital marketing agency",
  description:
    "Premium AI marketing services: content, social automation, campaigns, training, and chatbots.",
  metadataBase: new URL("https://marketing.magicai.mn"),
  openGraph: {
    title: "Magic AI Marketing",
    description:
      "AI-powered marketing that feels effortless: content, social automation, campaigns, training, and chatbots.",
    url: "https://marketing.magicai.mn",
    siteName: "Magic AI Marketing",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} ${jetbrainsMono.variable} min-h-dvh bg-[#F5F5F4] font-[var(--font-sans)] text-zinc-950 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
