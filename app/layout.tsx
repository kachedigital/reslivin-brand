import "./globals.css"
import { Inter, Outfit } from "next/font/google"
import type React from "react"
import type { Metadata } from "next"
import { ThemeProvider } from "@/components/theme-provider"
import Link from "next/link"
import Image from "next/image"
import { Twitter, Github, Linkedin, Mail } from "lucide-react"

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
})

const inter = Inter({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Reslivin | Sovereign Home Base",
  description:
    "Establish your private fortress. Own your intelligence, assets, and future with local-first AI and resilient frameworks.",
  generator: "Reslivin Engine",
  icons: {
    icon: "/favicon.png",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body className="font-body bg-slate-950 text-white antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
        <footer className="bg-[#0f1115] border-t border-slate-800 text-white font-body py-16 mt-20">
          <div className="max-w-7xl mx-auto px-6 md:px-16">
            <div className="grid md:grid-cols-3 gap-12">
              {/* Brand */}
              <div className="space-y-4">
                <Link href="/" className="inline-block">
                  <Image src="/logo.png" alt="Reslivin" width={280} height={60} className="h-16 w-auto" />
                </Link>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Empowering professional autonomy through sovereign AI and resilient digital asset ownership.
                </p>
                <div className="flex space-x-4 pt-2">
                  <Link href="#" className="hover:text-[#1D90A5] transition">
                    <Twitter className="w-5 h-5" />
                  </Link>
                  <Link href="#" className="hover:text-[#1D90A5] transition">
                    <Github className="w-5 h-5" />
                  </Link>
                  <Link href="#" className="hover:text-[#1D90A5] transition">
                    <Linkedin className="w-5 h-5" />
                  </Link>
                </div>
              </div>

              {/* Links */}
              <div>
                <h3 className="font-bold font-display mb-4 text-white uppercase tracking-widest text-sm">Explore</h3>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li>
                    <Link href="#pillars" className="hover:text-[#1D90A5] transition">
                      The Vault
                    </Link>
                  </li>
                  <li>
                    <Link href="#how" className="hover:text-[#1D90A5] transition">
                      The Process
                    </Link>
                  </li>
                  <li>
                    <Link href="#guide" className="hover:text-[#1D90A5] transition">
                      Gateway
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h3 className="font-bold font-display mb-4 text-white uppercase tracking-widest text-sm">Security</h3>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <span>sovereign@reslivin.com</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-slate-900 mt-12 pt-6 text-[10px] font-mono text-slate-600 text-center uppercase tracking-[0.2em]">
              © {new Date().getFullYear()} Reslivin Architecture • All systems sovereign.
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
