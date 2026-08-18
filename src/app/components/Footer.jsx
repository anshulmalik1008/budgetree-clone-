"use client";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-12 px-10 text-gray-300">

      <div className="grid md:grid-cols-3 gap-10">

        {/* Company */}
        <div>
          <h2 className="text-white text-xl font-bold mb-4">
            Budgetree
          </h2>
          <p>
            Smart SaaS platform for Loyalty, Rewards, Voucher and Payroll systems.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>Home</li>
            <li>About</li>
            <li>Services</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white mb-3">Contact</h3>
          <p>Email: support@budgetree.com</p>
          <p>Phone: +91 91939 11100</p>
          <p>Noida, India</p>
        </div>

      </div>

      <div className="text-center mt-10 text-sm text-gray-500">
        © 2026 Budgetree. All rights reserved.
      </div>

    </footer>
  );
}

