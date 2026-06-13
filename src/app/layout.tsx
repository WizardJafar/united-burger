import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "United Burger | Amerika vaybi shu yerda",
  description:
    "SMASH BURGER | LAVASH | HOT-DOG — Oddiy fast food dan zeriksangiz, yagona yechim UNITED. Buyurtma: 77 449-11-11",
  keywords:
    "united burger, smash burger, lavash, hot-dog, fast food, toshkent, uzbekistan",
  openGraph: {
    title: "United Burger | Amerika vaybi shu yerda",
    description:
      "SMASH BURGER | LAVASH | HOT-DOG — Oddiy fast food dan zeriksangiz, yagona yechim UNITED",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-[#1A1A1A]">
        {children}
      </body>
    </html>
  );
}
