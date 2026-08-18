"use client";

import { useState } from "react";

const data = [
  {
    title: "Loyalty Program",
    detail: "Automated customer reward system for retention.",
  },
  {
    title: "Voucher System",
    detail: "Digital coupons & discount management platform.",
  },
  {
    title: "Salary Automation",
    detail: "Smart payroll handling for companies.",
  },
];

export default function Services() {

  const [active, setActive] = useState(null);

  return (
    <section id="services" className="py-20 bg-gray-950 text-white px-10">

      <h2 className="text-4xl text-center mb-10">
        Our Services
      </h2>

      <div className="grid md:grid-cols-3 gap-6">

        {data.map((item, i) => (
          <div
            key={i}
            onClick={() => setActive(i)}
            className="p-6 bg-white/10 rounded-xl cursor-pointer hover:scale-105 transition"
          >
            <h3 className="text-blue-400 font-bold">{item.title}</h3>

            {active === i && (
              <p className="mt-3 text-gray-300">
                {item.detail}
              </p>
            )}
          </div>
        ))}

      </div>

    </section>
  );
}

