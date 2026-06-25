import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const DEFAULT_FEATURES = [
  {
    id: 'grooming',
    icon: 'Scissors',
    image: null,
    name: 'Premium Grooming',
    benefit: 'Pamper your pet with gentle, expert grooming that leaves them looking and feeling their absolute best.',
  },
  {
    id: 'walking',
    icon: 'Footprints',
    image: null,
    name: 'Daily Dog Walking',
    benefit: 'Tail-wagging adventures every day — keeping your pup active, happy, and socialised with loving care.',
  },
  {
    id: 'vet',
    icon: 'Stethoscope',
    image: null,
    name: 'Vet Visit Assistance',
    benefit: 'Stress-free vet trip coordination so your furry family member always gets the care they deserve.',
  },
  {
    id: 'boarding',
    icon: 'Home',
    image: null,
    name: 'Cosy Boarding',
    benefit: 'A warm, home-like retreat for your pet while you are away — safe, snug, and full of love.',
  },
  {
    id: 'training',
    icon: 'Award',
    image: null,
    name: 'Gentle Training',
    benefit: 'Positive reinforcement techniques that build trust and bring out the best in your companion.',
  },
  {
    id: 'nutrition',
    icon: 'UtensilsCrossed',
    image: null,
    name: 'Nutrition Guidance',
    benefit: 'Personalised meal plans crafted with care to keep your pet healthy, energetic, and thriving.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: 'easeOut',
    },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

function FeatureCard({ feature, index }) {
  const IconComponent = Icons[feature?.icon] || Icons['HelpCircle'];

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{
        y: -6,
        boxShadow: '0 20px 48px rgba(216, 162, 116, 0.22)',
        transition: { duration: 0.28, ease: 'easeOut' },
      }}
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-[#FFF7EC] via-[#FFF3E3] to-[#FFE8CC] shadow-md border border-[#F5DFC0] cursor-default"
    >
      {feature?.image ? (
        <div className="relative h-44 w-full overflow-hidden">
          <img
            src={feature.image}
            alt={feature?.name}
            data-imagine-id={`featuresbenefit-card-${index}-image`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FFF7EC]/70 to-transparent" />
        </div>
      ) : (
        <div className="flex h-44 w-full items-center justify-center bg-gradient-to-br from-[#FFE8CC] to-[#FFC493]/40">
          <motion.div
            whileHover={{ scale: 1.15, rotate: 6 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
            className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/70 shadow-sm"
          >
            <IconComponent size={32} strokeWidth={1.6} className="text-[#C47A3A]" />
          </motion.div>
        </div>
      )}

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFC493]/50 shadow-sm">
            <IconComponent size={18} strokeWidth={1.8} className="text-[#B86A28]" />
          </span>
          <h3
            data-imagine-id={`featuresbenefit-card-${index}-name`}
            className="font-merriweather text-base font-bold leading-snug text-[#6B3E1E]"
          >
            {feature?.name}
          </h3>
        </div>
        <p
          data-imagine-id={`featuresbenefit-card-${index}-benefit`}
          className="text-sm leading-relaxed text-[#9A6442] font-quicksand"
        >
          {feature?.benefit}
        </p>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[3px] origin-left scale-x-0 rounded-b-3xl bg-gradient-to-r from-[#D8A274] to-[#FFC493] transition-transform duration-300 group-hover:scale-x-100" />
    </motion.div>
  );
}

function FeaturesBenefitsGrid({ features }) {
  const displayFeatures = features?.length > 0 ? features : DEFAULT_FEATURES;

  return (
    <section
      id="features"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#FFF7EC] via-[#FFF3E3] to-[#FFE8CC] py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={undefined}
      >
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#FFC493]/30 blur-3xl" />
        <div className="absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-[#D8A274]/25 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-screen-xl px-6 md:px-10">
        <motion.div
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mb-14 text-center"
        >
          <span
            data-imagine-id="featuresbenefit-section-tag"
            className="mb-3 inline-block rounded-full bg-[#FFC493]/50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#B86A28] font-quicksand"
          >
            What We Offer
          </span>
          <h2
            data-imagine-id="featuresbenefit-section-heading"
            className="font-merriweather text-3xl font-bold leading-snug text-[#5C2E0E] md:text-4xl lg:text-5xl"
          >
            Our Warm Pet Care Services
          </h2>
          <p
            data-imagine-id="featuresbenefit-section-subheading"
            className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#9A6442] font-quicksand md:text-lg"
          >
            Every pet deserves gentle, devoted care. Discover the thoughtful services we have crafted with love for your furry family.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {displayFeatures?.map((feature, idx) => (
            <FeatureCard key={feature?.id ?? idx} feature={feature} index={idx} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default FeaturesBenefitsGrid;