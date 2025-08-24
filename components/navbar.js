// components/Navbar.js
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-purple-700 via-purple-600 to-purple-800 text-white p-4 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-extrabold tracking-wide">💼 Student Freelancer Workplace</h1>
        <div className="space-x-6 text-lg">
          <Link href="/" className="hover:text-purple-200 transition">Home</Link>
          <Link href="/projects" className="hover:text-purple-200 transition">Projects</Link>
          <Link href="/contact" className="hover:text-purple-200 transition">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
