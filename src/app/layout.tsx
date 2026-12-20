import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/layout/AppShell";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NEGIZ — Interaktiv biznes ta’lim platformasi",
  description:
    "Boshqalarning tajribasi. Sizning qarorlaringiz. Haqiqiy bilim. O‘zbekistondagi tadbirkorlar uchun real keyslar, ochiq ma’lumotlar va qaror qabul qilish simulyatori.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" className={`${inter.variable} ${manrope.variable}`}>
      <body className="font-sans antialiased bg-[#F6F7F5] text-[#18201D] overflow-x-hidden">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
