"use client";

import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="py-20 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <p className="text-red-600 text-sm font-semibold uppercase tracking-widest mb-3">Get in Touch</p>
            <h2 className="text-3xl font-bold text-gray-900 mb-5">Tell Us About Your Business</h2>
            <p className="text-gray-500 leading-relaxed mb-8">
              Not sure what you need? That's fine. Just tell us how your business works today and what's giving you headaches. We'll figure out together whether custom software can help.
            </p>
            <div className="space-y-4 text-sm text-gray-600">
              <div className="flex items-start gap-3">
                <span className="text-red-600 font-bold mt-0.5">📍</span>
                <span>Kuala Lumpur, Malaysia</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-red-600 font-bold mt-0.5">📞</span>
                <span>012-443 5502</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-red-600 font-bold mt-0.5">✉️</span>
                <span>customerservice@cb.com.my</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-red-600 font-bold mt-0.5">🕐</span>
                <span>Mon – Fri, 9am – 6pm</span>
              </div>
            </div>
          </div>

          <div>
            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-10 text-center">
                <p className="text-2xl mb-3">✅</p>
                <p className="text-green-800 font-semibold text-lg mb-2">Message Sent!</p>
                <p className="text-green-700 text-sm">We'll get back to you within 1 business day.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ahmad bin Kassim"
                    className="w-full border border-gray-300 rounded px-4 py-2.5 text-sm focus:outline-none focus:border-red-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Syarikat ABC Sdn Bhd"
                    className="w-full border border-gray-300 rounded px-4 py-2.5 text-sm focus:outline-none focus:border-red-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="w-full border border-gray-300 rounded px-4 py-2.5 text-sm focus:outline-none focus:border-red-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+60 12-345 6789"
                    className="w-full border border-gray-300 rounded px-4 py-2.5 text-sm focus:outline-none focus:border-red-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">What do you need help with?</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell us about your business and the problem you're facing..."
                    className="w-full border border-gray-300 rounded px-4 py-2.5 text-sm focus:outline-none focus:border-red-500 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-red-600 text-white font-semibold py-3 rounded hover:bg-red-700"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
