"use client"
import { motion } from "motion/react"
import { LampContainer } from "@/components/ui/lamp"

export default function LampDemo() {
  return (
    <LampContainer>
      <motion.h1
        initial={{ opacity: 0.5, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="mt-12 text-4xl md:text-6xl font-display font-bold text-center text-white"
      >
        {"Own Your Future"} <br /> {"The Sovereign Home Base"}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0.5, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.5,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="text-xl font-display font-semibold text-center text-[#B7B7B7] max-w-2xl mt-4"
      >
        Centralize your scattered intelligence into a fortified vault. Reslivin provides the chassis for your
        professional memory and the partner for your growth.
      </motion.p>
    </LampContainer>
  )
}
