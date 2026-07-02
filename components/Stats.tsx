"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, Globe2, HeartHandshake, Layers3 } from "lucide-react";

type Stat = {
  value: string;
  label: string;
  description?: string;
};

export function Stats({ items }: { items: Stat[] }) {
  const icons = [Layers3, HeartHandshake, Globe2, BriefcaseBusiness];

  return (
    <section className="relative z-20 -mt-12 bg-light px-4 pb-16 sm:px-6 lg:-mt-16 lg:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 rounded-[2rem] border border-white/10 bg-navy/95 p-3 shadow-[0_28px_90px_rgba(11,16,32,0.28)] backdrop-blur-2xl sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => (
          <StatCard key={item.label} item={item} index={index} Icon={icons[index % icons.length]} />
        ))}
      </div>
    </section>
  );
}

function StatCard({
  item,
  index,
  Icon
}: {
  item: Stat;
  index: number;
  Icon: typeof Layers3;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      whileHover={{ y: -6 }}
      className="group rounded-[1.55rem] border border-white/10 bg-white/[0.06] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition duration-300 hover:border-cyan/40 hover:bg-white/[0.09]"
    >
      <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-cyan ring-1 ring-white/10 transition group-hover:bg-cyan/20 group-hover:text-white">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="font-heading text-4xl font-semibold tracking-tight text-white sm:text-5xl">{item.value}</p>
      <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-cyan">{item.label}</p>
      {item.description ? <p className="mt-4 text-sm leading-6 text-white/60">{item.description}</p> : null}
    </motion.div>
  );
}
