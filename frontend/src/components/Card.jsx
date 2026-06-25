import { motion } from 'framer-motion';

export default function Card({
  children,
  className = '',
  hover = true,
  padding = 'p-6',
  as: Tag = 'div',
}) {
  const base =
    'bg-white rounded-[1.5rem] shadow-[0_6px_30px_rgba(216,162,116,0.15)] border border-[#F5E6D3] overflow-hidden';

  if (hover) {
    return (
      <motion.div
        className={`${base} ${padding} ${className}`}
        whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(216,162,116,0.25)' }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <Tag className={`${base} ${padding} ${className}`}>
      {children}
    </Tag>
  );
}
