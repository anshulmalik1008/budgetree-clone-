"use client";

import { motion } from "framer-motion";

const stats = [
  { v: "10M+", l: "Rewards Processed" },
  { v: "500+", l: "Enterprise Clients" },
  { v: "99.99%", l: "Uptime" },
  { v: "175+", l: "Countries" },
];

export default function Stats() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="grid grid-cols-2 md:grid-cols-4 text-center py-16"
    >
      {stats.map((s, i) => (
        <div key={i}>
          <h1 className="text-3xl text-cyan-400 font-bold">{s.v}</h1>
          <p className="text-gray-400">{s.l}</p>
        </div>
      ))}
    </motion.section>
  );
}

