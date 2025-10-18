import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const font = Bricolage_Grotesque({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://shelf.vercel.app'),
  title: "Gaurav Soni's Shelf",
  description: "Gaurav's library of books and papers.",
  keywords: [
    "Gaurav Soni's Shelf",
    "Gaurav",
    "Gaurav Soni Shelf",
    "Gaurav Soni Library",
    "Gaurav Soni Blogs",
    "gauravsoni's library",
    "shelf",
    "gauravsonii",
  ],
  authors: [
    {
      name: `Gaurav Soni`,
      url: 'https://shelf.vercel.app',
    },
  ],
  creator: `Gaurav Soni`,
  openGraph: {
    title: `Gaurav Soni`,
    description: "Gaurav's library of books and papers.",
    url: 'https://shelf.vercel.app',
    images: [
      {
        url: '/preview.png',
      },
    ],
    siteName: `Gaurav Soni`,
    locale: "en_US",
    type: "website",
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
  twitter: {
    title: `Gaurav Soni`,
    card: "summary_large_image",
    site: 'https://shelf.vercel.app',
    creator: `Gaurav Soni`,
    description: "Gaurav's library of books and papers.",
    images: [
      {
        url: '/preview.png',
        width: 1200,
        height: 630,
        alt: `Gaurav Soni`,
      },
    ],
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
        className={`${font.className} antialiased`}
      >
         <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            forcedTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
      </body>
    </html>
  );
}
