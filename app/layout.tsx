import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nomio Digital - Code by the Coast, Ship from Paradise",
  description: "Lombok's first tech-optimized workspace where innovators launch startups, ship products, and scale ventures while living the ultimate digital nomad dream.",
  keywords: "digital nomad, lombok, indonesia, startup, tech hub, coworking, remote work, founders, developers, innovation",
  authors: [{ name: "Nomio Digital" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "Nomio Digital - Code by the Coast, Ship from Paradise",
    description: "Join Lombok's tech revolution. Build your startup from paradise with cutting-edge infrastructure and a thriving innovation community.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nomio Digital - Code by the Coast, Ship from Paradise",
    description: "Join Lombok's tech revolution. Build your startup from paradise with cutting-edge infrastructure.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
