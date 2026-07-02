"use client";

import { motion } from "framer-motion";

export function TechCloud({ items }: { items: string[] }) {
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
      {items.map((item, index) => (
        <motion.div
          key={item}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          animate={{ y: [0, index % 2 === 0 ? -6 : 6, 0] }}
          viewport={{ once: true }}
          transition={{
            opacity: { duration: 0.45, delay: index * 0.04 },
            y: { duration: 4 + (index % 3), repeat: Infinity, ease: "easeInOut" }
          }}
          whileHover={{ scale: 1.04 }}
          className="group rounded-[1.35rem] border border-white/10 bg-white/[0.06] p-4 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur transition duration-300 hover:border-cyan/40 hover:bg-white/[0.1] hover:shadow-[0_20px_70px_rgba(6,182,212,0.18)]"
        >
          <span className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-sm font-black text-navy shadow-sm transition group-hover:bg-brand-gradient group-hover:text-white">
            {item
              .split(/[\s.]+/)
              .map((part) => part[0])
              .join("")
              .slice(0, 2)}
          </span>
          <span className="block text-center text-sm font-bold">{item}</span>
        </motion.div>
      ))}
    </div>
  );
}
