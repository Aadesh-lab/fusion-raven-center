import { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const CheckIcon = Icons['Check'] || Icons['HelpCircle'];
const StarIcon = Icons['Star'] || Icons['HelpCircle'];

const DEFAULT_PLANS = [
  {
    id: 'snuggle',
    tier: 'Snuggle',
    tagline: 'Perfect for occasional care',
    price: 29,
    accent: 'bg-[#FFF0E0]',
    border: 'border-[#F5C9A0]',
    badge: null,
    benefits: [
      'Daily check-in visits',
      'Feeding & fresh water',
      'Playtime & cuddles',
      'Post-visit photo update',
    ],
  },
  {
    id: 'pawsitive',
    tier: 'Pawsitive',
    tagline: 'Our most popular package',
    price: 59,
    accent: 'bg-[#FFF7EC]',
    border: 'border-[#D8A274]',
    badge: 'Most Popular',
    benefits: [
      'Everything in Snuggle',
      'Overnight stay at your home',
      'Grooming brush & nail trim',
      'Daily health check report',
      'Priority weekend booking',
    ],
  },
  {
    id: 'vipet',
    tier: 'VIPet',
    tagline: 'The ultimate pampering experience',
    price: 99,
    accent: 'bg-[#FFF0E0]',
    border: 'border-[#F5C9A0]',
    badge: null,
    benefits: [
      'Everything in Pawsitive',
      'Dedicated personal carer',
      'Full spa bath & blow dry',
      'Vet coordination included',
      'Unlimited photo & video updates',
      'Monthly wellness summary',
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

const headingVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

export default function PricingPlans({ plans }) {
  const pricingPlans = plans?.length ? plans : DEFAULT_PLANS;
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section
      id="pricing"
      className="relative w-full overflow-hidden py-24 px-4"
    >
      <div
        className="absolute inset-0 -z-10"
        style={undefined}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFF7EC] via-[#FFF0DC] to-[#FDEBD0]" />
        <div className="absolute top-0 left-0 w-full h-40 bg-[#FFF7EC] rounded-b-[60%] opacity-60" />
        <div className="absolute bottom-0 left-0 w-full h-32 bg-[#FDEBD0]" />
      </div>

      <div className="max-w-screen-xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={headingVariants}
        >
          <span
            data-imagine-id="pricingplans-eyebrow"
            className="inline-block text-sm font-semibold tracking-widest uppercase text-[#C47B3A] mb-3 font-[Quicksand,system-ui,sans-serif]"
          >
            Tailored For Every Pet
          </span>
          <h2
            data-imagine-id="pricingplans-heading"
            className="text-4xl md:text-5xl font-bold text-[#4A2C0A] leading-tight font-[Merriweather,serif] mb-4"
          >
            Simple, Honest Pricing
          </h2>
          <p
            data-imagine-id="pricingplans-subheading"
            className="text-lg text-[#7A4F2A] max-w-xl mx-auto font-[Quicksand,system-ui,sans-serif]"
          >
            No hidden fees. No surprises. Just pure, loving care for your furry family member.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={containerVariants}
        >
          {pricingPlans?.map((plan, idx) => {
            const isPopular = plan?.badge === 'Most Popular';
            const isHovered = hoveredId === plan?.id;

            return (
              <motion.div
                key={plan?.id || idx}
                variants={cardVariants}
                onMouseEnter={() => setHoveredId(plan?.id)}
                onMouseLeave={() => setHoveredId(null)}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3, ease: 'easeOut' },
                }}
                className={[
                  'relative rounded-3xl border-2 p-8 flex flex-col gap-6 transition-shadow duration-300',
                  plan?.accent,
                  plan?.border,
                  isPopular
                    ? 'shadow-2xl shadow-[#D8A27440] md:-mt-4 md:mb-4'
                    : 'shadow-md shadow-[#D8A27420]',
                  isHovered ? 'shadow-xl shadow-[#D8A27438]' : '',
                ].join(' ')}
              >
                {plan?.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span
                      data-imagine-id={`pricingplans-badge-${idx}`}
                      className="inline-flex items-center gap-1.5 bg-[#D8A274] text-white text-xs font-bold tracking-wide uppercase px-4 py-1.5 rounded-full shadow-md font-[Quicksand,system-ui,sans-serif]"
                    >
                      <StarIcon size={12} className="fill-white" />
                      {plan?.badge}
                    </span>
                  </div>
                )}

                <div className="pt-2">
                  <h3
                    data-imagine-id={`pricingplans-tier-${idx}`}
                    className="text-2xl font-bold text-[#4A2C0A] font-[Merriweather,serif] mb-1"
                  >
                    {plan?.tier}
                  </h3>
                  <p
                    data-imagine-id={`pricingplans-tagline-${idx}`}
                    className="text-sm text-[#A0622A] font-[Quicksand,system-ui,sans-serif]"
                  >
                    {plan?.tagline}
                  </p>
                </div>

                <div className="flex items-end gap-1">
                  <span
                    data-imagine-id={`pricingplans-currency-${idx}`}
                    className="text-2xl font-semibold text-[#C47B3A] mb-1 font-[Quicksand,system-ui,sans-serif]"
                  >
                    $
                  </span>
                  <span
                    data-imagine-id={`pricingplans-price-${idx}`}
                    className="text-5xl font-bold text-[#4A2C0A] leading-none font-[Merriweather,serif]"
                  >
                    {plan?.price}
                  </span>
                  <span
                    data-imagine-id={`pricingplans-period-${idx}`}
                    className="text-sm text-[#A0622A] mb-1.5 font-[Quicksand,system-ui,sans-serif]"
                  >
                    / month
                  </span>
                </div>

                <div className="w-full h-px bg-[#E8C9A0] rounded-full" />

                <ul className="flex flex-col gap-3 flex-1">
                  {plan?.benefits?.map((benefit, bIdx) => (
                    <li
                      key={bIdx}
                      data-imagine-id={`pricingplans-benefit-${idx}-${bIdx}`}
                      className="flex items-start gap-3 text-sm text-[#5A3A18] font-[Quicksand,system-ui,sans-serif]"
                    >
                      <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-[#FFC493] flex items-center justify-center">
                        <CheckIcon size={12} className="text-[#7A3A0A] stroke-[2.5]" />
                      </span>
                      {benefit}
                    </li>
                  ))}
                </ul>

                <motion.button
                  data-imagine-id={`pricingplans-cta-${idx}`}
                  whileHover={{
                    scale: 1.03,
                    boxShadow: '0 8px 30px rgba(196, 123, 58, 0.35)',
                    transition: { duration: 0.2, ease: 'easeOut' },
                  }}
                  whileTap={{ scale: 0.97 }}
                  className={[
                    'w-full py-4 px-8 rounded-2xl font-semibold text-base tracking-wide transition-colors duration-200 font-[Quicksand,system-ui,sans-serif]',
                    isPopular
                      ? 'bg-[#D8A274] text-white hover:bg-[#C47B3A]'
                      : 'bg-white text-[#C47B3A] border-2 border-[#D8A274] hover:bg-[#FFF0E0]',
                  ].join(' ')}
                >
                  Get Started
                </motion.button>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.p
          data-imagine-id="pricingplans-footer-note"
          className="text-center text-sm text-[#A0622A] mt-12 font-[Quicksand,system-ui,sans-serif]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          All plans include a free meet-and-greet session. Cancel anytime, no questions asked.
        </motion.p>
      </div>
    </section>
  );
}