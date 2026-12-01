import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nguyen Pham Cong Anh — Finance · Model · Data · AI",
  description:
    "Portfolio of Nguyen Pham Cong Anh — AI, Data & Quantitative Systems Engineer. Yggdrasil Data Platform, Bifrost Proxy, Valkyrie, Mimir, Heimdall, and FUTA Spatial Simulation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#090a08] text-[#dff3f6] font-sans selection:bg-[#62c8d4]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
