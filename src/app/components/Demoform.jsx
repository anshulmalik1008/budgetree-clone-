export default function Demoform() {
  return (
    <section
      id="demo"
      className="min-h-screen py-20 px-6 flex justify-center items-center"
    >
        <h1 className="text-5xl text-red-500 text-center">

        </h1>
      <div className="max-w-2xl w-full bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10">
        <h2 className="text-4xl font-bold text-center mb-4">
          Schedule a Free Demo
        </h2>

        <p className="text-center text-gray-400 mb-8">
          See how Budgettree can automate rewards, vouchers,
          loyalty programs and payroll incentives.
        </p>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-4 rounded-xl bg-black/20 border border-white/10"
          />

          <input
            type="text"
            placeholder="Company Name"
            className="w-full p-4 rounded-xl bg-black/20 border border-white/10"
          />

          <input
            type="email"
            placeholder="Work Email"
            className="w-full p-4 rounded-xl bg-black/20 border border-white/10"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full p-4 rounded-xl bg-black/20 border border-white/10"
          />

          <select className="w-full p-4 rounded-xl bg-black/20 border border-white/10">
            <option>Interested In</option>
            <option>Rewards Platform</option>
            <option>Voucher Management</option>
            <option>Loyalty Programs</option>
            <option>Payroll Automation</option>
          </select>

          <textarea
            rows="4"
            placeholder="Tell us about your requirements..."
            className="w-full p-4 rounded-xl bg-black/20 border border-white/10"
          />

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 py-4 rounded-xl font-semibold"
          >
            Schedule Demo
          </button>
        </form>
      </div>
    </section>
  );
}

