"use client"

import { motion } from "framer-motion"
import { FlipWords } from "@/components/ui/flip-words"
import { Button } from "@/components/ui/button"
import React, { useEffect, useState } from "react"

export default function Hero() {
  const [isClient, setIsClient] = useState(false)

  // Words to cycle through in the FlipWords component
  const words = ["Intelligence", "Destiny", "Assets", "Future"]

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return (
      <div className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-[#0f1115]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-white/90 mb-10 font-body">Initializing...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-[90vh] overflow-hidden flex items-center justify-center">
      {/* Background Overlay */}
      <div className="absolute inset-0 z-0 bg-[#0f1115]/50"></div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 w-full py-20">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-5xl md:text-7xl font-display font-bold text-white mb-6"
        >
          Own Your <FlipWords words={words} duration={3000} className="text-[#1D90A5]" />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-3xl mx-auto text-lg sm:text-xl text-[#B7B7B7] mb-12 font-body leading-relaxed"
        >
          Stop being a passenger in the AI revolution. <span className="text-white font-semibold">Reslivin</span> is your
          Home Base—the chassis for your professional memory, the vault for your assets, and the partner for your
          growth.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-6"
        >
          <Button
            asChild
            className="px-8 py-7 text-lg bg-[#1D90A5] hover:bg-[#157a8c] text-white transition-all duration-300 rounded-lg font-display font-bold shadow-[0_0_20px_rgba(29,144,165,0.3)] cursor-pointer"
          >
            <a href="#guide">Establish Your Home Base</a>
          </Button>
          <Button
            variant="outline"
            asChild
            className="px-8 py-7 text-lg border-2 border-[#2d343a] text-white hover:bg-white/5 transition-all duration-300 rounded-lg font-display cursor-pointer"
          >
            <a href="https://reslivin.com/ecosystem" target="_blank" rel="noopener noreferrer">
              View the Ecosystem
            </a>
          </Button>
        </motion.div>
      </div>
    </div>
  )
}
