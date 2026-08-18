"use client";

export default function Contact() {
  return (
    <section className="py-20 px-10">

      <h2 className="text-4xl text-center mb-10 text-cyan-400">
        Contact Sales
      </h2>

      <div className="max-w-xl mx-auto space-y-4 px-4 ">

        <input className="w-full p-3 bg-white/5 border border-white/10 rounded" placeholder="Name" />
        <input className="w-full p-3 bg-white/5 border border-white/10 rounded" placeholder="Email" />
        <input className="w-full p-3 bg-white/5 border border-white/10 rounded" placeholder="Company" />
        <textarea className="w-full p-3 bg-white/5 border border-white/10 rounded" rows="4" placeholder="Message" />

        <button className="w-full bg-blue-500 py-3 rounded-full hover:scale-105 transition text-sm md:text-base">
          Request Demo
        </button>

      </div>

    </section>
  );
}


