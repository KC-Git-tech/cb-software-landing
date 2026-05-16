const services = [
  {
    title: "Consultation",
    desc: "Not sure where to start? We sit down with you, understand how your business works, and recommend the right software approach — no jargon, no pressure.",
    icon: "💬",
  },
  {
    title: "Migration",
    desc: "Moving from old software, spreadsheets, or paper records? We handle the transfer safely so your data is accurate and nothing gets left behind.",
    icon: "🔄",
  },
  {
    title: "Project Management",
    desc: "We run your software project from start to finish — planning, building, testing, and launching — so you don't have to manage developers yourself.",
    icon: "📋",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-14">
          <p className="text-red-600 text-sm font-semibold uppercase tracking-widest mb-3">What We Build</p>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Solutions for Retailers & Wholesalers</h2>
          <p className="text-gray-500 max-w-xl">
            Every system we build is custom-made to match your workflow — not the other way around.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((s) => (
            <div key={s.title} className="border border-gray-200 rounded-lg p-7 hover:shadow-md hover:border-red-200">
              <div className="text-3xl mb-4">{s.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
