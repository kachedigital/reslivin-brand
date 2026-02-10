"use client"

import { motion } from "framer-motion"
import { ShieldCheck, Lock, Compass, Cpu, Database, Navigation } from "lucide-react"
import { useEffect, useState } from "react"

const vaultNodes = [
  {
    title: "Sovereign AI Partnership",
    description:
      "Stop chasing AI across dozens of tabs. Connect any 'Brain' (BYOK) to your private vault. One unified memory, zero data harvesting.",
    icon: <ShieldCheck className="w-8 h-8 text-[#1D90A5]" />,
    glow: "from-[#1D90A5] to-[#2d343a]",
    nodeLabel: "Intelligence",
    nodeSub: "The Command Center",
  },
  {
    title: "Fortified Digital Assets",
    description:
      "Build your economic safety net with high-leverage frameworks and professional goods. You own the assets; you own the outcome.",
    icon: <Lock className="w-8 h-8 text-[#1D90A5]" />,
    glow: "from-[#2d343a] to-[#1D90A5]",
    nodeLabel: "Inventory",
    nodeSub: "The Asset Bunker",
  },
  {
    title: "Resilience Mastery",
    description:
      "Transition from passenger to pilot. Learn to leverage AI-Human partnership to navigate economic volatility with calm authority.",
    icon: <Navigation className="w-8 h-8 text-[#1D90A5]" />,
    glow: "from-[#1D90A5] to-[#1a1f24]",
    nodeLabel: "Agency",
    nodeSub: "The Driver's Manual",
  },
]

export default function ReslivinCorePillars() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return (
      <section id="pillars" className="relative py-24 px-6 md:px-16 bg-[#0f1115] overflow-hidden text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 relative z-10">
            {vaultNodes.map((node, index) => (
              <div key={index} className="bg-[#1a1f24] rounded-xl p-8 border border-slate-800 h-full">
                <div className="text-xs font-bold text-[#1D90A5] uppercase tracking-widest mb-2">{node.nodeLabel}</div>
                <h3 className="text-2xl font-display font-bold mb-4">{node.title}</h3>
                <p className="text-[#B7B7B7] text-sm leading-relaxed">{node.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="pillars" className="relative py-24 px-6 md:px-16 bg-[#0f1115] overflow-hidden text-white">
      {/* Background Architectural Grid (Subtle) */}
      <div className="absolute inset-0 opacity-10 pointer-events-none mb-20">
        <div className="h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">The Sovereign Vault</h2>
          <p className="text-[#B7B7B7] max-w-2xl mx-auto font-body">
            Centralized infrastructure for the modern pilot. Not just tools — a fortified ecosystem.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {vaultNodes.map((node, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2, duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="relative bg-[#1a1f24] rounded-xl p-8 border border-slate-800 group-hover:border-[#1D90A5]/30 group-hover:shadow-[0_0_20px_rgba(29,144,165,0.05)] transition-all duration-500 overflow-hidden h-full flex flex-col items-start">
                <div className="flex justify-between w-full items-start mb-6">
                  <div className="text-[10px] font-bold text-[#1D90A5] uppercase tracking-[0.2em] bg-[#1D90A5]/5 px-2 py-1 rounded">
                    {node.nodeLabel}
                  </div>
                  <div className="opacity-40 group-hover:opacity-100 transition-opacity duration-500">
                    {node.icon}
                  </div>
                </div>

                <div className="mb-2 text-xs text-slate-500 font-mono tracking-tight">{node.nodeSub}</div>
                <h3 className="text-2xl font-display font-bold mb-4 text-white group-hover:text-[#1D90A5] transition-colors duration-300">
                  {node.title}
                </h3>
                <p className="text-[#B7B7B7] text-sm font-body leading-relaxed mb-6 flex-grow">{node.description}</p>

                <div className="w-full h-[1px] bg-slate-800 mb-6"></div>

                <div className="text-[10px] font-mono text-slate-600 uppercase tracking-widest flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#1D90A5] animate-pulse"></div>
                  Node Active
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Section Footer Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          viewport={{ once: true }}
          className="mt-20 flex justify-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#1a1f24] border border-slate-800 shadow-xl">
            <span className="w-2 h-2 rounded-full bg-[#1D90A5]"></span>
            <span className="text-xs font-mono text-slate-400 tracking-widest uppercase">
              Zero-Retention Architecture • User-Controlled Keys
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

