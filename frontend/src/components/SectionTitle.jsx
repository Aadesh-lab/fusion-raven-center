import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function SectionTitle({ title, subtitle, center = true, paw = true }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      className={`flex flex-col gap-3 mb-10 ${center ? 'items-center text-center' : 'items-start text-left'}`}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: 'easeOut' }}
    >
      {paw && <span className="text-3xl mb-1">🐾</span>}
      <h2
        className="text-3xl md:text-4xl font-bold text-[#8B5E3C] leading-tight"
        style={{ fontFamily: '"Merriweather", serif' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="text-[#C4A882] text-base md:text-lg max-w-xl"
          style={{ fontFamily: '"Quicksand", sans-serif' }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
