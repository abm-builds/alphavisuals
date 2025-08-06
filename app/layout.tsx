import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display } from "next/font/google"
import "./globals.css"
import Navigation from "@/components/navigation"

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: "AlphaVisuals`",
  description: "Professional videography services",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={playfair.variable}>
      <body className="font-playfair bg-beige text-dark-green">
        <Navigation />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  )
}
