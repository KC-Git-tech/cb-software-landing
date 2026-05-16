import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image src="/logo.png" alt="CB Software Logo" width={36} height={36} className="object-contain" />
              <span className="text-white font-bold">CB Software Sdn Bhd</span>
            </div>
            <p className="text-sm leading-relaxed">
              Custom software development for retailers and wholesalers across Malaysia.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#services" className="hover:text-white">Services</Link></li>
              <li><Link href="#reviews" className="hover:text-white">Client Stories</Link></li>
              <li><Link href="#contact" className="hover:text-white">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>📍 Kuala Lumpur, Malaysia</li>
              <li>📞 012-443 5502</li>
              <li>✉️ customerservice@cb.com.my</li>
              <li>🕐 Mon – Fri, 9am – 6pm</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© {new Date().getFullYear()} CB Software Sdn Bhd. All rights reserved.</p>
          <p>SSM Registered · Malaysia</p>
        </div>
      </div>
    </footer>
  );
}
