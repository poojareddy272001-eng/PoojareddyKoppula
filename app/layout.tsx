import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import SEO from "@/components/seo";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const baseUrl = "https://poojareddykoppula.com";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Pooja Reddy Koppula | Data Analyst & Business Intelligence Expert",
    template: "%s | Pooja Reddy Koppula"
  },
  description: "Experienced Data Analyst with 3+ years transforming complex data into actionable insights. Specializing in SQL, Python, R, Tableau, Power BI, and predictive analytics. $5M+ business impact delivered.",
  keywords: [
    "Pooja Reddy Koppula",
    "Data Analyst",
    "Business Intelligence",
    "Data Analytics",
    "Power BI Expert",
    "SQL Developer",
    "Python Data Analysis",
    "Tableau Developer",
    "Machine Learning",
    "Predictive Analytics",
    "Memphis Data Analyst",
    "Tennessee Data Analyst",
    "ETL Developer",
    "Data Visualization",
    "Business Analytics",
    "Data Science",
    "Dashboard Development",
    "Statistical Analysis",
    "Big Data Analytics",
    "Cloud Analytics"
  ],
  authors: [{ 
    name: "Pooja Reddy Koppula",
    url: baseUrl 
  }],
  creator: "Pooja Reddy Koppula",
  publisher: "Pooja Reddy Koppula",
  alternates: {
    canonical: baseUrl,
  },
  openGraph: {
    title: "Pooja Reddy Koppula - Data Analyst & BI Expert",
    description: "Transforming Data into Business Value | $5M+ Impact | Expert in SQL, Python, Power BI, Tableau | Available for Analytics Consulting",
    type: "website",
    locale: "en_US",
    url: baseUrl,
    siteName: "Pooja Reddy Koppula - Data Analytics Portfolio",
    images: [
      {
        url: `${baseUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Pooja Reddy Koppula - Data Analyst Portfolio"
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pooja Reddy Koppula - Data Analyst & BI Expert",
    description: "Transforming Data into Business Value | $5M+ Impact | Expert in SQL, Python, Power BI, Tableau",
    images: [`${baseUrl}/og-image.png`],
    creator: "@poojareddy",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
    other: [
      {
        rel: "mask-icon",
        url: "/safari-pinned-tab.svg",
        color: "#8b5cf6",
      },
    ],
  },
  manifest: "/manifest.json",
  category: "Portfolio",
  classification: "Data Analytics Professional Portfolio",
  referrer: "origin-when-cross-origin",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
  verification: {
    google: "google-site-verification-code",
    yandex: "yandex-verification-code",
    yahoo: "yahoo-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <SEO />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}