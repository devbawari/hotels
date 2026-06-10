"use client";

import { useState } from "react";
import Link from "next/link";
import { MountainSnow, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-forest text-sand sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-2">
            <MountainSnow className="h-8 w-8 text-gold" />
            <Link href="/" className="font-bold text-xl tracking-wider text-sand">
              NAINITAL <span className="text-gold font-light">RETREAT</span>
            </Link>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 items-center">
            <Link href="/" className="hover:text-gold transition-colors duration-200">Home</Link>
            <Link href="/rooms" className="hover:text-gold transition-colors duration-200">Rooms</Link>
            <a href="/#amenities" className="hover:text-gold transition-colors duration-200">Amenities</a>
            <a href="/#gallery" className="hover:text-gold transition-colors duration-200">Gallery</a>
            <a href="/#contact" className="hover:text-gold transition-colors duration-200">Contact</a>
            <a href="tel:+919876543210" className="bg-gold text-forest px-4 py-2 rounded font-bold hover:bg-white transition-colors duration-200 flex items-center gap-2 text-sm">
              📞 +91 98765 43210
            </a>
          </nav>
          
          {/* Mobile Hamburger Button */}
          <div className="md:hidden flex items-center relative z-[60]">
            <button 
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="text-gold hover:text-sand focus:outline-none p-2 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={28} className="pointer-events-none" /> : <Menu size={28} className="pointer-events-none" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <div className="md:hidden bg-forest/95 backdrop-blur-md border-t border-forest/20 shadow-xl absolute top-full left-0 w-full z-50">
          <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col items-center">
            <Link href="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium hover:text-gold transition-colors duration-200">Home</Link>
            <Link href="/rooms" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium hover:text-gold transition-colors duration-200">Rooms</Link>
            <a href="/#amenities" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium hover:text-gold transition-colors duration-200">Amenities</a>
            <a href="/#gallery" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium hover:text-gold transition-colors duration-200">Gallery</a>
            <a href="/#contact" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium hover:text-gold transition-colors duration-200">Contact</a>
            <a href="tel:+919876543210" className="mt-4 block bg-gold text-forest px-6 py-3 rounded-lg font-bold hover:bg-white transition-colors duration-200 text-center w-full max-w-[200px]">
              Call Us Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
