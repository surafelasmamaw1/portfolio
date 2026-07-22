import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import "./globals.css";

// Set up fonts with optimizations
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: true,
  fallback: ["Georgia", "serif"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Surafel Asmamaw - Software Developer",
    template: "%s | Surafel Asmamaw",
  },
  description: "Personal portfolio of Surafel Asmamaw, a passionate software developer crafting digital products.",
  keywords: ["portfolio", "software developer", "web developer", "react", "next.js"],
  authors: [{ name: "Surafel Asmamaw" }],
  creator: "Surafel Asmamaw",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://example.com",
    siteName: "Surafel Asmamaw - Portfolio",
    title: "Surafel Asmamaw - Software Developer",
    description: "Personal portfolio of Surafel Asmamaw, a passionate software developer.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Surafel Asmamaw - Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Surafel Asmamaw - Software Developer",
    description: "Personal portfolio of Surafel Asmamaw, a passionate software developer.",
    images: ["/og-image.png"],
    creator: "@yourhandle",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F5F2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`} suppressHydrationWarning>
      <body className="bg-background text-foreground font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
