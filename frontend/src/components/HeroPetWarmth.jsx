import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const PawPrint = Icons['PawPrint'] || Icons['HelpCircle'];
const ChevronRight = Icons['ChevronRight'] || Icons['HelpCircle'];
const Heart = Icons['Heart'] || Icons['HelpCircle'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

const imageVariants = {
  hidden: { opacity: 0, x: 48, scale: 0.96 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.75, ease: 'easeOut', delay: 0.2 },
  },
};

function HeroPetWarmth({ headline, subheadline, ctaLabel, imageSrc }) {
  const resolvedHeadline = headline || 'Warm Care for Your Beloved Pet';
  const resolvedSubheadline =
    subheadline ||
    'Trusted, cozy, and professional pet care services tailored with love. Your furry family member deserves the very best — every single day.';
  const resolvedCtaLabel = ctaLabel || 'Book a Cozy Pet Service';
  const resolvedImage = imageSrc || 'https://placehold.co/600x420/FFC493/7C4A1E?text=Happy+Pet';

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-[#FFF7EC] py-16 md:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#FFC493] opacity-20 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-[#D8A274] opacity-15 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#FFC493] opacity-10 blur-[80px]" />
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          className="flex flex-col md:flex-row items-center gap-12 lg:gap-20"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="flex-1 flex flex-col items-start gap-6 text-left">
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 bg-[#FFC493] bg-opacity-40 text-[#7C4A1E] text-sm font-semibold px-4 py-2 rounded-full border border-[#D8A274] border-opacity-40"
            >
              <PawPrint size={15} className="text-[#D8A274]" />
              <span data-imagine-id="heropet-warmth-badge">Trusted by 2,000+ pet families</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              data-imagine-id="heropet-warmth-headline"
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-[#3D1F0A]"
              style={{}}
            >
              {resolvedHeadline}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              data-imagine-id="heropet-warmth-subheadline"
              className="text-base md:text-lg text-[#7C4A1E] leading-relaxed max-w-lg opacity-90"
            >
              {resolvedSubheadline}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2"
            >
              <motion.button
                data-imagine-id="heropet-warmth-cta"
                className="inline-flex items-center gap-3 bg-[#D8A274] text-white font-bold text-base px-8 py-4 rounded-2xl shadow-lg cursor-pointer select-none"
                whileHover={{
                  scale: 1.04,
                  boxShadow: '0 8px 32px 0 rgba(216,162,116,0.45)',
                }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                aria-label={resolvedCtaLabel}
              >
                <PawPrint size={18} />
                {resolvedCtaLabel}
                <ChevronRight size={18} />
              </motion.button>

              <motion.div
                variants={itemVariants}
                className="inline-flex items-center gap-2 text-[#A0612A] text-sm font-medium"
              >
                <Heart size={15} className="text-[#FFC493]" fill="#FFC493" />
                <span data-imagine-id="heropet-warmth-trust-note">No commitment required</span>
              </motion.div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex items-center gap-4 pt-2"
            >
              <div className="flex -space-x-3">
                {['A', 'B', 'C'].map((letter, idx) => (
                  <img
                    key={letter}
                    src={`https://placehold.co/40x40/D8A274/ffffff?text=${letter}`}
                    alt={`Pet owner ${letter}`}
                    data-imagine-id={`heropet-warmth-avatar-${idx}`}
                    className="w-9 h-9 rounded-full border-2 border-[#FFF7EC] object-cover"
                    onError={(e) => {
                      e.currentTarget.src =
                        'https://placehold.co/40x40/FFC493/ffffff?text=P';
                    }}
                  />
                ))}
              </div>
              <p
                data-imagine-id="heropet-warmth-social-proof"
                className="text-sm text-[#7C4A1E] font-medium"
              >
                <span className="font-bold text-[#3D1F0A]">4.9★</span> from over 500 happy pet parents
              </p>
            </motion.div>
          </div>

          <motion.div
            className="flex-1 w-full max-w-sm md:max-w-none flex justify-center"
            variants={imageVariants}
          >
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-[#FFC493] to-[#D8A274] opacity-30 blur-xl" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src={resolvedImage}
                  alt="Happy pet enjoying cozy care services"
                  data-imagine-id="heropet-warmth-hero-image"
                  className="w-full h-80 md:h-[420px] object-cover"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://placehold.co/600x420/FFC493/7C4A1E?text=Happy+Pet';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3D1F0A] via-transparent to-transparent opacity-20" />
              </div>

              <motion.div
                className="absolute -bottom-5 -left-5 bg-white rounded-2xl px-4 py-3 shadow-xl border border-[#FFC493] border-opacity-50 flex items-center gap-3"
                initial={{ opacity: 0, y: 16, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.85, duration: 0.5, ease: 'easeOut' }}
              >
                <div className="w-9 h-9 bg-[#FFF7EC] rounded-xl flex items-center justify-center">
                  <PawPrint size={18} className="text-[#D8A274]" />
                </div>
                <div>
                  <p
                    data-imagine-id="heropet-warmth-card-stat"
                    className="text-sm font-bold text-[#3D1F0A] leading-none"
                  >
                    2,000+ Pets Cared For
                  </p>
                  <p
                    data-imagine-id="heropet-warmth-card-sub"
                    className="text-xs text-[#A0612A] mt-0.5"
                  >
                    With love & expertise
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="absolute -top-4 -right-4 bg-[#D8A274] rounded-2xl px-4 py-3 shadow-xl flex items-center gap-2"
                initial={{ opacity: 0, y: -16, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 1.0, duration: 0.5, ease: 'easeOut' }}
              >
                <Heart size={15} className="text-white" fill="white" />
                <p
                  data-imagine-id="heropet-warmth-card-rating"
                  className="text-sm font-bold text-white"
                >
                  4.9 / 5 Rating
                </p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroPetWarmth;