import { Inter } from "next/font/google"
import { cn } from "@/lib/utils"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import type React from "react"

// import { UserProvider } from "@/contexts/UserContext"
import { AuthProvider } from "@/contexts/AuthContext"
import { TeamProvider } from "@/contexts/TeamContext"

import "@/styles/globals.css"

const inter = Inter({ subsets: ["latin"] })

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <head />
      <body className={cn("min-h-screen bg-background font-sans antialiased", inter.className)}>
        <AuthProvider>
          <TeamProvider>
            <div className="relative flex min-h-screen flex-col">
              <SiteHeader />
              <main className="flex-1 pt-16">{children}</main>
              <SiteFooter />
            </div>
          </TeamProvider>
        </AuthProvider>
      </body>
    </html>
  )
}

import './globals.css'

export const metadata = {
  generator: 'v0.dev'
};
