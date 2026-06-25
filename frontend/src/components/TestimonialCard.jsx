import { motion } from 'framer-motion';

export default function TestimonialCard({ name, avatar, rating = 5, text, petName }) {
  const stars = Array.from({ length: 5 }, (_, i) => (
    <span key={i} className={i < rating ? 'text-[#FFC493]' : 'text-[#E8D5C0]'}>★</span>
  ));

  return (
    <motion.div
      className="bg-white rounded-[1.5rem] shadow-[0_6px_30px_rgba(216,162,116,0.15)] border border-[#F5E6D3] p-6 flex flex-col gap-4"
      whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(216,162,116,0.28)' }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <div className="flex gap-1 text-xl">{stars}</div>
      <p className="text-[#7A5132] text-sm leading-relaxed italic" style={{ fontFamily: '"Merriweather", serif' }}>
        "{text}"
      </p>
      <div className="flex items-center gap-3 mt-auto pt-2 border-t border-[#F5E6D3]">
        {avatar ? (
          <img src={avatar} alt={name} className="w-10 h-10 rounded-full object-cover border-2 border-[#FFC493]" />
        ) : (
          <div className="w-10 h-10 rounded-full bg-[#FFC493] flex items-center justify-center text-white font-bold text-sm">
            {name?.charAt(0)}
          </div>
        )}
        <div>
          <p className="text-[#8B5E3C] font-bold text-sm" style={{ fontFamily: '"Quicksand", sans-serif' }}>{name}</p>
          {petName && <p className="text-[#C4A882] text-xs">Pet: {petName}</p>}
        </div>
      </div>
    </motion.div>
  );
}
