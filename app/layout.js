import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "https://drashtikeval.vercel.app");

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Drashti & Keval — A Tale Written in Golden Light | માંગલિક પ્રસંગો",
  description: "|| શ્રી ગણેશાય નમઃ || || શ્રીનાથજી બાવા પ્રસન્નોસ્તુ || Drashti & Keval - A Tale Written in Golden Light. ૨૬ થી ૨૯ જાન્યુઆરી ૨૦૨૭, અમદાવાદ. શુભ લગ્ન નિમંત્રણ.",
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: "/favicon.png",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Drashti & Keval Wedding Invitation",
    title: "Drashti & Keval — A Tale Written in Golden Light",
    description: "|| શ્રી ગણેશાય નમઃ || ૨૬ થી ૨૯ જાન્યુઆરી ૨૦૨૭, અમદાવાદ. શુભ લગ્ન નિમંત્રણ.",
    images: [
      {
        url: "/assets/dkimage.jpeg",
        secureUrl: `${siteUrl}/assets/dkimage.jpeg`,
        width: 1200,
        height: 1600,
        type: "image/jpeg",
        alt: "Drashti & Keval — Wedding Invitation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Drashti & Keval — A Tale Written in Golden Light",
    description: "|| શ્રી ગણેશાય નમઃ || ૨૬ થી ૨૯ જાન્યુઆરી ૨૦૨૭, અમદાવાદ. શુભ લગ્ન નિમંત્રણ.",
    images: ["/assets/dkimage.jpeg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="gu">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700;800&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Great+Vibes&family=Jost:wght@300;400;500;600;700&family=Noto+Sans+Gujarati:wght@400;500;600;700&family=Noto+Serif+Gujarati:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
