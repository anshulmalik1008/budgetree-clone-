import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full h-16 z-50 bg-black/70 backdrop-blur border-b border-white/10">

      <div className="flex justify-between items-center px-6 md:px-10 h-full">

        <h1 className="text-white-450 font-bold">Budgetree</h1>

        <ul className="hidden md:flex gap-6 text-gray-300 text-sm">

          <li><Link href="/">Home</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li><Link href="/contact">Contact</Link></li>

        </ul>

      </div>

    </nav>
  );
}

