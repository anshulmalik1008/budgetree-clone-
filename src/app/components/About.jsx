"use client";

import { motion } from "framer-motion";

const points = [
  {
    title: "Loyalty Systems",
    desc: "Increase customer retention with smart reward programs",
    icon: "🎯",
  },
  {
    title: "Rewards Engine",
    desc: "Automated points, cashback & engagement system",
    icon: "🏆",
  },
  {
    title: "Voucher Platform",
    desc: "Digital coupons & campaign management tools",
    icon: "🎟️",
  },
  {
    title: "Salary Automation",
    desc: "Fast, secure payroll & payout processing system",
    icon: "💰",
  },
];

export default function About() {
  return (
    <section id="about" className="py-28 px-6 relative">

      {/* background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 via-transparent to-blue-500/10 blur-3xl"></div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative max-w-6xl mx-auto"
      >

        {/* GLASS CARD */}
        <div className="text-center p-10 rounded-3xl
          bg-white/5 backdrop-blur-xl
          border border-white/10
          shadow-lg shadow-cyan-500/10">

          <h2 className="text-4xl font-bold text-cyan-400 mb-4">
            About Budgetree
          </h2>

          <p className="text-gray-300 max-w-3xl mx-auto">
            Budgetree is an enterprise SaaS platform based in Noida helping companies
            manage loyalty, rewards, vouchers and payroll automation with scalable infrastructure.
          </p>

        </div>

        {/* FEATURES GRID */}
        <div className="grid md:grid-cols-2 gap-6 mt-12">

          {points.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-6 rounded-2xl
              bg-white/5 backdrop-blur-xl
              border border-white/10
              hover:border-cyan-500/40
              transition-all duration-300"
            >

              <div className="text-3xl">{item.icon}</div>

              <h3 className="text-xl font-semibold text-white mt-3">
                {item.title}
              </h3>

              <p className="text-gray-400 mt-2">
                {item.desc}
              </p>

            </motion.div>
          ))}

        </div>

      </motion.div>
    </section>
  );
}

