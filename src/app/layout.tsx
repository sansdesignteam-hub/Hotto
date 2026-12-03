import type { Metadata } from "next";
import "@fontsource-variable/inter-tight";
import "@fontsource/fira-code/400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "HOTTO — Premium Matcha, Perfectly Crafted",
  description:
    "Boost your energy and focus with ceremonial-grade matcha made from the finest tea leaves.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
