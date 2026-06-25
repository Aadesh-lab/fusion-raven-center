import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function Header({ navLinks = [] }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const MenuIcon = Icons['Menu'] || Icons['HelpCircle'];
  const XIcon = Icons['X'] || Icons['HelpCircle'];
  const PawPrintIcon = Icons['PawPrint'] || Icons['HelpCircle'];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`w-full sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFF7EC]/95 backdrop-blur-md shadow-[0_4px_32px_rgba(216,162,116,0.18)]'
          : 'bg-[#FFF7EC]/90 backdrop-blur-sm shadow-[0_2px_16px_rgba(216,162,116,0.10)]'
      }`}
    >
      <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
        <motion.a
          href="#home"
          data-imagine-id="header-logo"
          className="flex items-center gap-2 text-xl font-bold text-[#D8A274] tracking-tight select-none"
          whileHover={{ scale: 1.04 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <PawPrintIcon size={26} className="text-[#FFC493]" />
          <span data-imagine-id="header-brand-name" className="font-extrabold text-[#C0845A] text-xl tracking-wide">
            PawCare
          </span>
        </motion.a>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link, idx) => (
            <motion.a
              key={link?.label}
              href={link?.href}
              data-imagine-id={`header-nav-link-${idx}`}
              className="text-[#8B5E3C] font-semibold text-sm tracking-wide px-4 py-2 rounded-full hover:bg-[#FFC493]/20 hover:text-[#C0845A] transition-all duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              {link?.label}
            </motion.a>
          ))}
          <motion.a
            href="#contact"
            data-imagine-id="header-cta-btn"
            className="ml-3 bg-gradient-to-r from-[#FFC493] to-[#D8A274] text-white px-6 py-2 rounded-full text-sm font-bold shadow-md hover:shadow-[0_4px_20px_rgba(216,162,116,0.45)] transition-all duration-200"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 350 }}
          >
            Book Now
          </motion.a>
        </nav>

        <motion.button
          className="md:hidden text-[#D8A274] p-2 rounded-xl hover:bg-[#FFC493]/20 transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          whileTap={{ scale: 0.9 }}
        >
          {open ? <XIcon size={24} /> : <MenuIcon size={24} />}
        </motion.button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-[#FFF7EC]/98 backdrop-blur-md border-t border-[#FFC493]/20"
          >
            <div className="px-6 pt-3 pb-6 flex flex-col gap-2">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link?.label}
                  href={link?.href}
                  data-imagine-id={`header-mobile-link-${idx}`}
                  className="text-[#8B5E3C] font-semibold text-base px-4 py-3 rounded-2xl hover:bg-[#FFC493]/20 hover:text-[#C0845A] transition-all duration-200"
                  onClick={() => setOpen(false)}
                  initial={{ x: -16, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.05, ease: 'easeOut' }}
                >
                  {link?.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                data-imagine-id="header-mobile-cta-btn"
                className="mt-2 bg-gradient-to-r from-[#FFC493] to-[#D8A274] text-white px-6 py-3 rounded-full text-sm font-bold text-center shadow-md"
                onClick={() => setOpen(false)}
                initial={{ x: -16, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: navLinks.length * 0.05 + 0.05, ease: 'easeOut' }}
                whileTap={{ scale: 0.97 }}
              >
                Book Now
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
