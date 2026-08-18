export default function ContactPage() {
  return (
    <div className="min-h-screen px-10 py-20 text-white bg-[#0B0F19]">

      <h1 className="text-4xl font-bold text-cyan-400">
        Contact Us
      </h1>

      <form className="mt-10 max-w-md space-y-4">

        <input className="w-full p-3 bg-white/5 border border-white/10 rounded" placeholder="Name" />
        <input className="w-full p-3 bg-white/5 border border-white/10 rounded" placeholder="Email" />
        <textarea className="w-full p-3 bg-white/5 border border-white/10 rounded" placeholder="Message" />

        <button className="w-full bg-blue-500 py-3 rounded-full">
          Send Message
        </button>

      </form>

    </div>
  );
}
