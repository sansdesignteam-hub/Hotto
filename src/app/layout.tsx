import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Toaster } from "@/components/ui/Toaster";
import { FormModal } from "@/components/ui/FormModal";

// Font lokal: di-preload & diberi fallback Arial yang ukurannya disesuaikan,
// supaya headline tidak berubah jumlah baris saat font selesai dimuat (CLS).
const interTight = localFont({
  src: "../fonts/InterTight-Variable.woff2",
  weight: "100 900",
  variable: "--font-inter-tight",
  display: "swap",
});

const firaCode = localFont({
  src: "../fonts/FiraCode-Regular.woff2",
  weight: "400",
  variable: "--font-fira-code",
  display: "swap",
  adjustFontFallback: false,
  preload: false, // hanya dipakai di banner — jangan rebut bandwidth gambar hero
});

export const metadata: Metadata = {
  title: "HOTTO — Premium Matcha, Perfectly Crafted",
  description:
    "Boost your energy and focus with ceremonial-grade matcha made from the finest tea leaves.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${interTight.variable} ${firaCode.variable}`}>
      <body className="min-h-full">
        {children}
        <CustomCursor />
        <Toaster />
        <FormModal />
      </body>
    </html>
  );
}
