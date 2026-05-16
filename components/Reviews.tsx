const reviews = [
  {
    name: "Tan Wei Liang",
    company: "WL Trading Sdn Bhd",
    role: "Managing Director",
    quote:
      "Before CB Software, we were tracking stock in Excel and losing track of orders every week. Now everything is automated and our team saves at least 3 hours a day. The system is simple enough that even our older staff picked it up quickly.",
  },
  {
    name: "Siti Aminah Binti Razak",
    company: "Aminah Wholesale Distributors",
    role: "Operations Manager",
    quote:
      "They actually came to our warehouse to understand how we work before building anything. The system they delivered matches exactly how we run our business. I didn't have to change my process — the software adapted to me.",
  },
  {
    name: "David Lim",
    company: "Lim Brothers Retail Chain",
    role: "Owner",
    quote:
      "We have 4 outlets and needed a POS that could sync inventory across all of them in real time. CB Software built exactly that within 2 months. Support is also excellent — they respond fast whenever we have questions.",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-14">
          <p className="text-red-400 text-sm font-semibold uppercase tracking-widest mb-3">Client Stories</p>
          <h2 className="text-3xl font-bold text-white">What Our Clients Say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r) => (
            <div key={r.name} className="bg-gray-800 border border-gray-700 rounded-lg p-8">
              <p className="text-gray-300 text-sm leading-relaxed mb-6">"{r.quote}"</p>
              <div className="border-t border-gray-700 pt-5">
                <p className="font-bold text-white text-sm">{r.name}</p>
                <p className="text-gray-400 text-xs mt-1">{r.role} — {r.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
