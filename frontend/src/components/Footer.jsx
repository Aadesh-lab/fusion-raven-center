import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const PawIcon = Icons['PawPrint'] || Icons['HelpCircle'];
const InstagramIcon = Icons['Instagram'] || Icons['HelpCircle'];
const FacebookIcon = Icons['Facebook'] || Icons['HelpCircle'];

export default function Footer({ footerLinks = [] }) {
  const defaultLinks = footerLinks.length > 0 ? footerLinks : [
    { label: 'Privacy', href: '#privacy' },
    { label: 'Terms', href: '#terms' },
  ];

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
  ];

  const socialIcons = [
    { label: 'Paw', Icon: PawIcon },
    { label: 'Instagram', Icon: InstagramIcon },
    { label: 'Facebook', Icon: FacebookIcon },
  ];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
      className="bg-gradient-to-b from-[#FFF7EC] to-[#FAE8D2] border-t border-[#F0D9C0]"
    >
      <div className="max-w-screen-xl mx-auto px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-6">

        <motion.span
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
          className="text-xl font-bold tracking-tight text-[#8B5E3C]"
          style={{ fontFamily: '"Merriweather", serif' }}
          data-imagine-id="footer-brand"
        >
          Cozy Pet Care
        </motion.span>

        <motion.nav
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.25 }}
          className="flex flex-wrap items-center justify-center gap-6"
        >
          {navLinks.map((link, idx) => (
            <a
              key={link.label}
              href={link?.href}
              className="text-sm text-[#8B5E3C] hover:text-[#D8A274] transition-colors duration-200"
              style={{ fontFamily: '"Quicksand", sans-serif' }}
              data-imagine-id={`footer-nav-${idx}`}
            >
              {link?.label}
            </a>
          ))}
          {defaultLinks.map((link, idx) => (
            <a
              key={link.label}
              href={link?.href}
              className="text-sm text-[#C4A882] hover:text-[#D8A274] transition-colors duration-200 underline underline-offset-2"
              style={{ fontFamily: '"Quicksand", sans-serif' }}
              data-imagine-id={`footer-policy-${idx}`}
            >
              {link?.label}
            </a>
          ))}
        </motion.nav>

        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.3 }}
          className="flex items-center gap-3"
        >
          {socialIcons.map(({ label, Icon }) => (
            <motion.button
              key={label}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.95 }}
              aria-label={label}
              className="w-9 h-9 rounded-full bg-[#FFF0E0] border border-[#F0D9C0] flex items-center justify-center text-[#D8A274] hover:bg-[#FFC493] hover:text-white hover:border-[#FFC493] transition-all duration-200 shadow-sm"
              data-imagine-id={`footer-social-${label.toLowerCase()}`}
            >
              <Icon size={16} strokeWidth={2} />
            </motion.button>
          ))}
        </motion.div>
      </div>

      <div className="border-t border-[#F0D9C0] py-4 text-center">
        <p
          className="text-xs text-[#C4A882]"
          style={{ fontFamily: '"Quicksand", sans-serif' }}
          data-imagine-id="footer-copyright"
        >
          © 2024 Cozy Pet Care. All rights reserved.
        </p>
      </div>
    </motion.footer>
  );
}
