"use client"

import { Timeline } from "@/components/ui/timeline"
import { motion } from "framer-motion"

export default function ReslivinHowItWorks() {
  const timelineData = [
    {
      title: "Step 1: Secure the Vault",
      content: (
        <div className="space-y-4">
          <div className="bg-[#1a1f24] border border-slate-800 p-6 rounded-xl shadow-lg">
            <h3 className="font-display font-extrabold text-[#1D90A5] mb-2 uppercase tracking-tight">The Initialization</h3>
            <p className="text-slate-200">
              Establish your private Home Base. Initialize your local-first repository. This is your professional
              fortress—your data stays with you, always.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Step 2: Connect the Brains",
      content: (
        <div className="space-y-4">
          <div className="bg-[#1a1f24] border border-slate-800 p-6 rounded-xl shadow-lg">
            <h3 className="font-display font-extrabold text-[#1D90A5] mb-2 uppercase tracking-tight">The Handshake</h3>
            <p className="text-slate-200">
              Plug in your preferred AI models via BYOK. No middleman markups, no data harvesting. You provide the fuel;
              we provide the cockpit.
            </p>
          </div>
        </div>
      ),
    },
    {
      title: "Step 3: Deploy the Assets",
      content: (
        <div className="space-y-4">
          <div className="bg-[#1a1f24] border border-slate-800 p-6 rounded-xl shadow-lg">
            <h3 className="font-display font-extrabold text-[#1D90A5] mb-2 uppercase tracking-tight">The Velocity</h3>
            <p className="text-slate-200">
              Leverage Reslivin assets and frameworks to create high-leverage outcomes. Execute your vision with the
              speed of AI and the intuition of a human leader.
            </p>
          </div>
        </div>
      ),
    },
  ]

  return (
    <div className="bg-[#0f1115]">
      <Timeline data={timelineData} />
      {/* Home Base Anchor */}
      <div className="max-w-7xl mx-auto pb-40 px-4 md:px-8 lg:px-10 flex justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-[#1a1f24] border-2 border-[#1D90A5]/40 px-10 py-8 rounded-2xl shadow-[0_0_30px_rgba(29,144,165,0.1)] text-center relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1D90A5]/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">Sovereignty Established</h2>
          <p className="text-[#1D90A5] font-mono tracking-widest uppercase text-sm">You are now in the driver's seat.</p>
        </motion.div>
      </div>
    </div>
  )
}

