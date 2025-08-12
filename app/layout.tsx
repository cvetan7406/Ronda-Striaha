import type React from "react"
import type { Metadata } from "next"
import { Montserrat, Raleway } from "next/font/google"
import { LanguageProvider } from "@/lib/language-context"
import { CyrillicParticles } from "@/components/cyrillic-particles"
import "./globals.css"

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-montserrat",
})

const raleway = Raleway({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-raleway",
})

export const metadata: Metadata = {
  title: 'Българско училище „Родна стряха" | Bulgarian School "Rodna Striha" Cyprus',
  description:
    "Българско училище в Кипър за запазване на българския език, култура и традиции. Bulgarian school in Cyprus preserving Bulgarian language, culture and traditions.",
  keywords: "българско училище, Кипър, български език, култура, традиции, Bulgarian school, Cyprus",
  authors: [{ name: "Калина Панчева" }],
  creator: 'Българско училище „Родна стряха"',
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="bg" className={`${montserrat.variable} ${raleway.variable}`}>
      <body className="font-sans antialiased">
        <LanguageProvider>
          <CyrillicParticles />
          <div className="relative z-10">{children}</div>
        </LanguageProvider>
      </body>
    </html>
  )
}
