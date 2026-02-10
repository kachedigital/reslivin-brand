import Image from "next/image"

export default function Navbar() {
  return (
    <nav className="w-full px-6 md:px-16 py-4 bg-[#0f1115]/80 border-b border-slate-800 text-white fixed top-0 z-50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <Image src="/logo.png" alt="Reslivin" width={280} height={60} className="h-16 w-auto" priority />
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex gap-8 text-sm font-display font-medium uppercase tracking-widest">
          <a href="#pillars" className="hover:text-[#1D90A5] transition">
            The Vault
          </a>
          <a href="#how" className="hover:text-[#1D90A5] transition">
            The Process
          </a>
          <a href="#guide" className="hover:text-[#1D90A5] transition">
            Gateway
          </a>
        </div>

        {/* CTA Buttons */}
        <div className="flex gap-4 text-sm font-body items-center">
          <a href="/login" className="text-slate-400 hover:text-white transition py-2 px-4 uppercase tracking-tighter">
            Secure Login
          </a>
        </div>
      </div>
    </nav>
  )
}
