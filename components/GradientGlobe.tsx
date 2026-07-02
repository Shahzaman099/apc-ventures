"use client";

import { motion } from "framer-motion";

export function GradientGlobe() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto aspect-square w-full max-w-[560px]"
      aria-label="Animated digital product globe"
    >
      <div className="absolute inset-0 rounded-full bg-cyan/10 blur-3xl" />
      <div className="absolute inset-[3%] rounded-full border border-white/10" />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 44, repeat: Infinity, ease: "linear" }}
        className="apc-globe"
      />
      <div className="globe-ring globe-ring-one" />
      <div className="globe-ring globe-ring-two" />
      <div className="globe-ring globe-ring-three" />
      <motion.span
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="globe-orbit globe-orbit-one"
      >
        <span />
      </motion.span>
      <motion.span
        animate={{ rotate: -360 }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        className="globe-orbit globe-orbit-two"
      >
        <span />
      </motion.span>
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-6 top-12 hidden w-48 rounded-2xl border border-white/20 bg-white/10 p-4 text-left shadow-2xl backdrop-blur-xl lg:block"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">AI Strategy</p>
        <p className="mt-2 text-sm font-medium text-white">Production-grade intelligence for real workflows.</p>
      </motion.div>
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-16 right-7 hidden w-48 rounded-2xl border border-white/20 bg-white/10 p-4 text-left shadow-2xl backdrop-blur-xl lg:block"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">Cloud Scale</p>
        <p className="mt-2 text-sm font-medium text-white">Cloud-native systems with AI at the core.</p>
      </motion.div>
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-32 left-10 hidden w-44 rounded-2xl border border-white/20 bg-navy/40 p-4 text-left shadow-2xl backdrop-blur-xl lg:block"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan">SaaS Build</p>
        <p className="mt-2 text-sm font-medium text-white">Secure platforms built to launch and grow.</p>
      </motion.div>
    </motion.div>
  );
}
