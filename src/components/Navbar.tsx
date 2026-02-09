"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-white tracking-tighter">PATRIOT.io</div>
        
        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 text-white font-medium">
          <Link href="/" className="hover:text-orange-400 transition">Home</Link>
          <Link href="/about" className="hover:text-orange-400 transition">About</Link>
          <Link href="/info" className="hover:text-orange-400 transition">Info</Link>
          <Link href="/contact" className="hover:text-orange-400 transition">Contact</Link>
        </div>

        {/* Mobile Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white text-3xl">
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black/90 absolute w-full flex flex-col items-center gap-6 py-10 animate-pulse">
          <Link href="/" onClick={() => setIsOpen(false)} className="text-xl text-white">Home</Link>
          <Link href="/about" onClick={() => setIsOpen(false)} className="text-xl text-white">About</Link>
          <Link href="/contact" onClick={() => setIsOpen(false)} className="text-xl text-white">Contact</Link>
        </div>
      )}
    </nav>
  );
}