"use client"; // Required for state/hooks in App Router

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-p3r-primary text-white p-4 flex flex-wrap justify-between items-center shadow-lg">
      {/* Logo / Title */}
      <h1 className="text-2xl font-bold">P3R Portfolio</h1>

      {/* Hamburger button for small screens */}
      <button
        className="md:hidden block text-white text-2xl focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "✖" : "☰"}
      </button>

      {/* Links container with mobile background */}
      <div
        className={`w-full md:w-auto md:flex md:items-center transition-all duration-300 ${
          isOpen
            ? "block bg-p3r-primary/90 p-4 rounded-lg mt-2 md:mt-0"
            : "hidden"
        }`}
      >
        <div className="flex flex-col md:flex-row md:space-x-6">
          <Link href="/" className="hover:text-p3r-accent" onClick={() => setIsOpen(false)}>
            Home
          </Link>
          <Link href="/about" className="hover:text-p3r-accent" onClick={() => setIsOpen(false)}>
            About
          </Link>
          <Link href="/projects" className="hover:text-p3r-accent" onClick={() => setIsOpen(false)}>
            Projects
          </Link>
          <Link href="/contact" className="hover:text-p3r-accent" onClick={() => setIsOpen(false)}>
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
