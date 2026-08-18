"use client";

const brands = [
  { name: "Amazon", logo: "/logos/amazon.png" },
  { name: "Flipkart", logo: "/logos/flipkart.png" },
  { name: "Myntra", logo: "/logos/myntra.png" },
  { name: "Zomato", logo: "/logos/zomato.png" },
  { name: "Swiggy", logo: "/logos/swiggy.png" },
  { name: "Pine Labs", logo: "/logos/pinelabs.png" },
  { name: "IDFC Bank", logo: "/logos/idfc.png" },
];

export default function Brands() {
  return (
    <section className="py-10 overflow-hidden border-y border-white/10">

      <div className="flex w-max animate-scroll gap-20">

        {[...brands, ...brands].map((item, i) => (
          <div
            key={i}
            className="flex flex-col items-center justify-center gap-2 
            bg-white rounded-2xl px-6 py-4 
            min-w-[180px] shadow-lg"
          >

            {/* LOGO */}
            <img
              src={item.logo}
              alt={item.name}
              className="h-10 object-contain opacity-80 "
            />

            {/* NAME */}
            <p className="text-black text-sm font-medium">
              {item.name}
            </p>

          </div>
        ))}
        

      </div>

    </section>
  );
}
