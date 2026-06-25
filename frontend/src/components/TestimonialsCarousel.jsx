import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const ChevronLeft = Icons['ChevronLeft'] || Icons['HelpCircle'];
const ChevronRight = Icons['ChevronRight'] || Icons['HelpCircle'];
const Star = Icons['Star'] || Icons['HelpCircle'];
const Quote = Icons['Quote'] || Icons['HelpCircle'];

const DEFAULT_TESTIMONIALS = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    pet: 'Golden Retriever Mom',
    quote: 'Our dog Biscuit absolutely adores coming here. The team treats him like family — we always leave knowing he is in the best possible hands.',
    avatar: 'https://placehold.co/150x150/f5e6d3/a0714f?text=SM',
    rating: 5,
  },
  {
    id: 2,
    name: 'James & Clara Patel',
    pet: 'Cat Parents to Luna',
    quote: 'Luna is notoriously shy but she warmed up to the caretakers immediately. The attention to detail and genuine love for animals here is truly remarkable.',
    avatar: 'https://placehold.co/150x150/ffe4cc/c07840?text=JP',
    rating: 5,
  },
  {
    id: 3,
    name: 'Emily Tran',
    pet: 'Rabbit & Guinea Pig Parent',
    quote: 'I was nervous finding care for my small animals, but the staff knew exactly what to do. Coco and Peanut came home happy and healthy every single time.',
    avatar: 'https://placehold.co/150x150/fcd5b0/b06830?text=ET',
    rating: 5,
  },
  {
    id: 4,
    name: 'Marcus Webb',
    pet: 'Labrador Dad',
    quote: 'From grooming to daycare, the quality is consistently outstanding. Duke has never been more socialized or content. Truly a five-star experience.',
    avatar: 'https://placehold.co/150x150/f0dac5/9a6040?text=MW',
    rating: 5,
  },
];

const CARDS_DESKTOP = 3;
const CARDS_MOBILE = 1;

function StarRow({ count }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className="fill-amber-400 text-amber-400"
        />
      ))}
    </div>
  );
}

function TestimonialCard({ item, index }) {
  return (
    <motion.div
      key={item?.id}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -4, boxShadow: '0 16px 48px 0 rgba(180,110,60,0.13)' }}
      className="flex flex-col bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-md border border-[#f2dfc8] gap-5 flex-1 min-w-0"
    >
      <div className="flex items-center gap-1">
        <Quote size={20} className="text-[#D8A274] opacity-60" />
      </div>
      <p
        data-imagine-id={`testimonials-carousel-quote-${item?.id}`}
        className="text-[#7a5230] font-['Merriweather',serif] text-sm leading-relaxed flex-1"
      >
        {item?.quote}
      </p>
      <div className="flex items-center gap-4 mt-2">
        <div className="relative shrink-0">
          <div className="absolute inset-0 rounded-full bg-[#FFC493]/30 blur-sm scale-110" />
          <img
            data-imagine-id={`testimonials-carousel-avatar-${item?.id}`}
            src={item?.avatar}
            alt={item?.name}
            className="relative w-12 h-12 rounded-full object-cover border-2 border-[#D8A274]/50"
            onError={(e) => {
              e.currentTarget.src = 'https://placehold.co/150x150/f5e6d3/a0714f?text=?';
            }}
          />
        </div>
        <div className="flex flex-col gap-0.5">
          <span
            data-imagine-id={`testimonials-carousel-name-${item?.id}`}
            className="text-[#5a3a1a] font-semibold text-sm font-['Quicksand',system-ui,sans-serif] leading-tight"
          >
            {item?.name}
          </span>
          <span
            data-imagine-id={`testimonials-carousel-pet-${item?.id}`}
            className="text-[#b07848] text-xs font-['Quicksand',system-ui,sans-serif]"
          >
            {item?.pet}
          </span>
          <StarRow count={item?.rating ?? 5} />
        </div>
      </div>
    </motion.div>
  );
}

export default function TestimonialsCarousel({ testimonials }) {
  const data = (testimonials && testimonials.length > 0) ? testimonials : DEFAULT_TESTIMONIALS;
  const [index, setIndex] = useState(0);

  const visibleCount = CARDS_DESKTOP;
  const maxIndex = Math.max(0, data.length - visibleCount);

  const prev = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1));
  }, []);

  const next = useCallback(() => {
    setIndex((i) => Math.min(maxIndex, i + 1));
  }, [maxIndex]);

  const visibleCards = data.slice(index, index + visibleCount);
  const mobileCard = data?.[index];

  return (
    <section
      id="testimonials"
      className="relative w-full py-20 md:py-28 overflow-hidden"
    >
      <div
        className="absolute inset-0 -z-10"
        style={{}}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#FFF7EC] via-[#fdecd5] to-[#fce4c8]" />
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-[#FFC493]/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-[#D8A274]/15 blur-3xl" />
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.04]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="#a0714f" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="text-center mb-14"
        >
          <h2
            data-imagine-id="testimonials-carousel-heading"
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#5a3a1a] font-['Merriweather',serif] leading-tight mb-3"
          >
            Loved by Families &amp; Pets
          </h2>
          <p
            data-imagine-id="testimonials-carousel-subheading"
            className="text-[#b07848] font-['Quicksand',system-ui,sans-serif] text-base md:text-lg max-w-xl mx-auto"
          >
            Real stories from pet parents who trust us with their most beloved companions.
          </p>
        </motion.div>

        <div className="hidden md:block">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="grid grid-cols-3 gap-6 lg:gap-8"
            >
              {visibleCards.map((item, i) => (
                <TestimonialCard key={item?.id} item={item} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="block md:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={`mobile-${index}`}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.38, ease: 'easeOut' }}
            >
              {mobileCard && <TestimonialCard item={mobileCard} index={0} />}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-4 mt-10">
          <motion.button
            data-imagine-id="testimonials-carousel-prev-btn"
            onClick={prev}
            disabled={index === 0}
            whileTap={{ scale: 0.92 }}
            whileHover={{ scale: 1.08 }}
            aria-label="Previous testimonials"
            className="w-11 h-11 rounded-full flex items-center justify-center bg-white/90 border border-[#D8A274]/50 shadow-sm text-[#D8A274] disabled:opacity-30 disabled:cursor-not-allowed transition-colors hover:bg-[#FFF7EC]"
          >
            <ChevronLeft size={20} />
          </motion.button>

          <div className="flex gap-2">
            {data.slice(0, Math.max(1, data.length - visibleCount + 1)).map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                data-imagine-id={`testimonials-carousel-dot-${i}`}
                className={`rounded-full transition-all duration-300 ${
                  i === index
                    ? 'w-6 h-2.5 bg-[#D8A274]'
                    : 'w-2.5 h-2.5 bg-[#D8A274]/30 hover:bg-[#D8A274]/60'
                }`}
              />
            ))}
          </div>

          <motion.button
            data-imagine-id="testimonials-carousel-next-btn"
            onClick={next}
            disabled={index >= maxIndex}
            whileTap={{ scale: 0.92 }}
            whileHover={{ scale: 1.08 }}
            aria-label="Next testimonials"
            className="w-11 h-11 rounded-full flex items-center justify-center bg-white/90 border border-[#D8A274]/50 shadow-sm text-[#D8A274] disabled:opacity-30 disabled:cursor-not-allowed transition-colors hover:bg-[#FFF7EC]"
          >
            <ChevronRight size={20} />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
