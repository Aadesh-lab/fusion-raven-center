import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header({ navLinks = [] }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-[#FFF7EC] shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Brand */}
        <a href="/" className="flex items-center gap-2 text-2xl font-bold text-[#D8A274]" style={{ fontFamily: '"Merriweather", serif' }}>
          🐾 PawCare
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[#8B5E3C] font-semibold hover:text-[#FFC493] transition-colors duration-200 text-sm tracking-wide"
              style={{ fontFamily: '"Quicksand", sans-serif' }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-[#FFC493] text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-[#D8A274] shadow transition-all duration-200 hover:scale-105"
          >
            Book Now
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button className="md:hidden text-[#D8A274] text-2xl" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-[#FFF7EC] px-6 pb-4 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[#8B5E3C] font-semibold hover:text-[#FFC493] transition-colors text-base"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" className="bg-[#FFC493] text-white px-5 py-2 rounded-full text-sm font-bold text-center shadow" onClick={() => setOpen(false)}>
              Book Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
