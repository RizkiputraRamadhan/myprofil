import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  metadataBase: new URL("https://rizki-putra-ramadhan.laravel.cloud"),
  title: "Portofolio Rizki Putra Ramadhan",
  description:
    "Explore the portfolio of Rizki Putra Ramadhan – a developer passionate about crafting impactful digital solutions.",
  openGraph: {
    title: "Portofolio Rizki Putra Ramadhan",
    description:
      "Explore the portfolio of Rizki Putra Ramadhan – a developer passionate about crafting impactful digital solutions.",
    url: "https://rizki-putra-ramadhan.laravel.cloud",
    siteName: "Portofolio Rizki Putra Ramadhan",
    images: [
      {
        url: "/assets/img/porto.png",
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portofolio Rizki Putra Ramadhan",
    description:
      "Explore the portfolio of Rizki Putra Ramadhan – a developer passionate about crafting impactful digital solutions.",
    images: ["/assets/img/porto.png"],
  },
  icons: {
    icon: "/assets/img/logo_2.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("h-full antialiased", "font-sans", geist.variable, dmSans.variable)}>
      <head>
        <meta name="google-site-verification" content="78U_-EY1nf3jxsqaZicd9ARkbAX9M1BgyewmdupnGsA" />
        <link rel="preconnect" href="https://fonts.bunny.net" />
        <link
          href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/lightbox2/2.11.3/css/lightbox.min.css"
        />
        <script src="https://code.jquery.com/jquery-3.6.0.min.js" />
        <script src="https://cdnjs.cloudflare.com/ajax/libs/lightbox2/2.11.3/js/lightbox.min.js" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
