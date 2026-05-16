import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image src="/logo.png" alt="CB Software Logo" width={44} height={44} className="object-contain" />
          <span className="text-xl font-bold text-gray-900 tracking-tight">CB Software Sdn Bhd</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <Link href="#services" className="hover:text-red-600">Services</Link>
          <Link href="#reviews" className="hover:text-red-600">Clients</Link>
          <Link href="#contact" className="hover:text-red-600">Contact</Link>
        </nav>
        <a
          href="#contact"
          className="hidden md:inline-block bg-red-600 text-white text-sm font-semibold px-5 py-2 rounded hover:bg-red-700"
        >
          Get Started
        </a>
      </div>
    </header>
  );
}
