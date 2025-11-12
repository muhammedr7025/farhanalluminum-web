import type React from "react"
import type { Metadata } from "next"
import { Fredoka as Fredoka_One, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const fredokaOne = Fredoka_One({ weight: "400", subsets: ["latin"] })
const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Farhan Aluminium Glass Hardware | Premium Hardware & PVC Doors",
  description:
    "Top-quality aluminium materials, tools, PVC doors, and locks in Chanthavila, Trivandrum. Visit Farhan Aluminium Glass Hardware near Sainik School.",
  generator: "v0.app",
  keywords:
    "Farhan Aluminium Glass Hardware, aluminium hardware Chanthavila, hardware shop Trivandrum, PVC doors, tools, locks",
  openGraph: {
    title: "Farhan Aluminium Glass Hardware",
    description: "Premium hardware store with aluminium, glass, tools, and PVC doors in Chanthavila",
    url: "https://farhan-hardware.com",
    siteName: "Farhan Aluminium Glass Hardware",
    images: [
      {
        url: "/logo.png",
        width: 200,
        height: 200,
        alt: "Farhan Aluminium Glass Hardware Logo",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Farhan Aluminium Glass Hardware",
    description: "Premium hardware store with aluminium, glass, tools, and PVC doors",
    images: ["/logo.png"],
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Farhan Aluminium Glass Hardware",
              image: "https://farhan-hardware.com/logo.png",
              description: "Premium aluminium, glass, and hardware supplies",
              address: {
                "@type": "PostalAddress",
                streetAddress: "S square, PO, nr. Sainik School",
                addressLocality: "Chanthavila",
                addressRegion: "Kerala",
                postalCode: "695585",
                addressCountry: "IN",
              },
              telephone: "+919562933340",
              email: "farhanssquare@gmail.com",
              priceRange: "$$",
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                opens: "09:00",
                closes: "18:00",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "8.4606",
                longitude: "76.8851",
              },
            }),
          }}
        />
      </head>
      <body className={`font-sans antialiased ${inter.className}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
