import type { Metadata } from "next";
import { Syne, DM_Sans, JetBrains_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-syne-var",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans-var",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono-var",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NowIGetIt — Concept Explainer for Developers",
  description:
    "Turn any programming concept into vivid, memorable analogies. Finally, it clicked.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000",
  ),
  openGraph: {
    title: "NowIGetIt — Concept Explainer for Developers",
    description:
      "Turn any programming concept into vivid, memorable analogies.",
    type: "website",
    siteName: "NowIGetIt",
  },
  twitter: {
    card: "summary_large_image",
    title: "NowIGetIt — Concept Explainer for Developers",
    description:
      "Turn any programming concept into vivid, memorable analogies.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable} font-dm-sans antialiased`}
      >
        {children}
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}
