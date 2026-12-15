import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...pageMetadata({ title: site.title, description: site.description, path: "/" }),
};

export const viewport: Viewport = { themeColor: "#ffd400" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} antialiased`}>
      <body className="bg-white font-sans text-lg leading-relaxed text-black">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
