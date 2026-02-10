"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CheckCircle, AlertCircle, Fingerprint, Shield, Key } from "lucide-react"
import { subscribeToBeehiiv } from "@/app/actions/beehiiv-subscribe"

export default function ReslivinQuickStartGuide() {
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  const handleGatewaySubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMessage("")

    try {
      const formData = new FormData()
      formData.append("email", email)

      const result = await subscribeToBeehiiv(formData)

      if (result.success) {
        setIsSuccess(true)
      } else {
        setErrorMessage(result.message)
      }
    } catch (error) {
      console.error("Gateway access error:", error)
      setErrorMessage("Handshake failed. Please check your secure connection.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="guide" className="relative py-32 px-6 md:px-16 bg-[#0f1115] text-white overflow-hidden">
      {/* Background Architectural Grid */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:30px_30px]"></div>
      </div>

      <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
        {/* Left: Tactical Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex justify-center order-2 md:order-1"
        >
          <div className="relative group">
            <div className="absolute -inset-4 bg-[#1D90A5]/10 rounded-full blur-3xl group-hover:bg-[#1D90A5]/20 transition-all duration-1000"></div>
            <div className="relative bg-[#1a1f24] border-2 border-slate-800 p-12 rounded-[2rem] shadow-2xl flex items-center justify-center transform group-hover:rotate-3 transition-transform duration-700">
              <div className="relative">
                <div className="absolute inset-0 animate-ping opacity-20 text-[#1D90A5]">
                  <Shield size={120} strokeWidth={1} />
                </div>
                <Fingerprint size={120} className="text-[#1D90A5] relative z-10" strokeWidth={1} />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  className="absolute -inset-10 border border-dotted border-[#1D90A5]/30 rounded-full"
                ></motion.div>
                <div className="absolute -top-4 -right-4 bg-slate-900 border border-slate-700 p-2 rounded-lg">
                  <Key size={16} className="text-[#1D90A5]" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Initialization Section */}
        <div className="flex flex-col justify-center order-1 md:order-2">
          <div className="max-w-md mx-auto md:mx-0">
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="space-y-4">
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight">
                      Initialize Your <span className="text-[#1D90A5]">Sovereignty</span>
                    </h2>
                    <p className="text-[#B7B7B7] text-lg font-body leading-relaxed">
                      The economy won't wait. Establish your Home Base today and receive the Resilience Blueprint—your
                      tactical guide to professional autonomy and AI-Human partnership.
                    </p>
                  </div>

                  {errorMessage && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="p-3 bg-red-900/20 border border-red-500/30 rounded-lg flex items-center"
                    >
                      <AlertCircle className="w-4 h-4 text-red-400 mr-2 flex-shrink-0" />
                      <p className="text-red-400 text-sm font-mono">{errorMessage}</p>
                    </motion.div>
                  )}

                  <form onSubmit={handleGatewaySubmit} className="space-y-4">
                    <div className="relative group">
                      <Input
                        type="email"
                        placeholder="Enter your secure email..."
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-[#1a1f24] border-slate-800 text-white placeholder-slate-500 h-16 rounded-xl px-6 focus:border-[#1D90A5] focus:ring-[#1D90A5]/20 group-hover:border-slate-700 transition-all font-mono"
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#1D90A5] hover:bg-[#157a8c] text-white py-8 rounded-xl font-display font-bold text-lg shadow-[0_0_25px_rgba(29,144,165,0.25)] transition-all active:scale-[0.98] disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center justify-center gap-3">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          <span className="font-mono tracking-widest uppercase text-sm">Validating Handshake...</span>
                        </div>
                      ) : (
                        "Establish Home Base"
                      )}
                    </Button>
                  </form>

                  <div className="flex flex-col items-center gap-2 pt-4">
                    <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                      <Shield size={12} className="text-[#1D90A5]" />
                      Zero-Retention Policy • No Spam • Only Resilience
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-[#1a1f24] border-2 border-[#1D90A5] rounded-3xl p-10 text-center shadow-[0_0_50px_rgba(29,144,165,0.15)]"
                >
                  <div className="relative w-20 h-20 mx-auto mb-6">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15 }}
                      className="bg-[#1D90A5]/20 rounded-full w-full h-full flex items-center justify-center"
                    >
                      <CheckCircle className="w-10 h-10 text-[#1D90A5]" />
                    </motion.div>
                    <motion.div
                      animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                      className="absolute inset-0 border-2 border-[#1D90A5] rounded-full"
                    ></motion.div>
                  </div>

                  <h3 className="text-2xl font-display font-bold text-white mb-2">Handshake Verified</h3>
                  <p className="text-[#B7B7B7] mb-8 font-body">
                    Vault connection active. Synchronization complete. Your Resilience Blueprint is deploying to your
                    secure inbox.
                  </p>

                  <Button
                    onClick={() => (window.location.href = "https://reslivin.com/blueprint")}
                    className="bg-[#1D90A5] hover:bg-[#157a8c] text-white px-8 py-6 rounded-xl font-display font-bold"
                  >
                    Enter the Ecosystem
                  </Button>

                  <div className="mt-6 flex items-center justify-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                      Vault Initialized: Active
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

