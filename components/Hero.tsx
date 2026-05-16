export default function Hero() {
  return (
    <section
      className="relative bg-cover bg-center border-b border-gray-800"
      style={{ backgroundImage: "url('/hero-bg.jpg')" }}
    >
      <div className="absolute inset-0 bg-gray-900/70" />
      <div className="relative max-w-7xl mx-auto px-6 py-28">
        <div className="max-w-3xl">
          <p className="text-red-400 text-sm font-semibold uppercase tracking-widest mb-4">
            Custom Software for Malaysian Businesses
          </p>
          <h1 className="text-5xl font-bold text-white leading-tight mb-6">
            Every little helps
          </h1>
          <p className="text-xl text-gray-300 mb-10 leading-relaxed">
            We build tailor-made software for retailers and wholesalers — from inventory and order management to billing and reporting. No bloated off-the-shelf tools. Just what your business actually needs.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="bg-red-600 text-white font-semibold px-7 py-3 rounded hover:bg-red-700"
            >
              Talk to Us
            </a>
            <a
              href="#services"
              className="border border-gray-400 text-gray-200 font-semibold px-7 py-3 rounded hover:border-white hover:text-white"
            >
              See What We Do
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
