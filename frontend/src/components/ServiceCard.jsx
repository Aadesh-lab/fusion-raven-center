import { motion } from 'framer-motion';

export default function ServiceCard({ icon, title, description, price, href }) {
  return (
    <motion.a
      href={href || '#'}
      className="bg-white rounded-[1.5rem] shadow-[0_6px_30px_rgba(216,162,116,0.15)] border border-[#F5E6D3] p-7 flex flex-col gap-4 group no-underline"
      whileHover={{ y: -6, boxShadow: '0 16px 48px rgba(216,162,116,0.28)' }}
      transition={{ type: 'spring', stiffness: 240, damping: 18 }}
    >
      {icon && (
        <span className="text-4xl mb-1 block">{icon}</span>
      )}
      <h3
        className="text-xl font-bold text-[#8B5E3C] group-hover:text-[#D8A274] transition-colors"
        style={{ fontFamily: '"Merriweather", serif' }}
      >
        {title}
      </h3>
      {description && (
        <p className="text-[#C4A882] text-sm leading-relaxed flex-1" style={{ fontFamily: '"Quicksand", sans-serif' }}>
          {description}
        </p>
      )}
      {price && (
        <div className="mt-auto pt-3 border-t border-[#F5E6D3]">
          <span className="text-[#FFC493] font-bold text-lg">{price}</span>
        </div>
      )}
    </motion.a>
  );
}
