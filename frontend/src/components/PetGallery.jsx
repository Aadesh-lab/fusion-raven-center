import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const HeartIcon = Icons['Heart'] || Icons['HelpCircle'];

const DEFAULT_IMAGES = [
  { src: 'https://placehold.co/600x450/F5E6D3/D8A274?text=Happy+Puppy', alt: 'Happy puppy playing in the sunlight' },
  { src: 'https://placehold.co/600x450/F5E6D3/D8A274?text=Pet+Family+Love', alt: 'A loving pet family together' },
  { src: 'https://placehold.co/600x450/F5E6D3/D8A274?text=Pet+Care+Grooming', alt: 'Professional pet care and grooming' },
  { src: 'https://placehold.co/600x450/F5E6D3/D8A274?text=Happy+Pets', alt: 'Cute dog and cat living happily together' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.92, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: 'easeOut',
    },
  },
};

export default function PetGallery({ images }) {
  const galleryImages = images?.length ? images : DEFAULT_IMAGES;

  return (
    <section
      id="gallery"
      className="relative py-20 md:py-28 px-6 md:px-10 overflow-hidden"
      style={{}}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#FFF7EC] via-[#FFF0DC] to-[#FFE8CC] -z-10" />
      <div
        className="absolute -top-16 -left-16 w-72 h-72 rounded-full opacity-20 -z-10"
        style={{background: 'radial-gradient(circle, #FFC493 0%, transparent 70%)'}}
      />
      <div
        className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full opacity-20 -z-10"
        style={{background: 'radial-gradient(circle, #D8A274 0%, transparent 70%)'}}
      />

      <div className="max-w-screen-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="text-center mb-12 md:mb-16"
        >
          <span
            data-imagine-id="petgallery-eyebrow"
            className="inline-block text-sm font-semibold tracking-widest uppercase text-[#D8A274] mb-3 font-outfit"
          >
            Memories &amp; Smiles
          </span>
          <h2
            data-imagine-id="petgallery-heading"
            className="text-4xl md:text-5xl font-bold text-[#5C3A1E] leading-tight font-merriweather"
          >
            Gallery of Happy Moments
          </h2>
          <p
            data-imagine-id="petgallery-subheading"
            className="mt-4 text-base md:text-lg text-[#9C6B3C] max-w-xl mx-auto font-outfit"
          >
            Every pet deserves joy. Here&apos;s a glimpse into the love and care we pour into every visit.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8"
        >
          {galleryImages?.map((image, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className="group relative rounded-3xl overflow-hidden shadow-md hover:shadow-xl cursor-pointer"
              style={{boxShadow: '0 8px 32px 0 rgba(180,110,60,0.10)'}}
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5E6D3]">
                <motion.img
                  data-imagine-id={`petgallery-image-${idx}`}
                  src={image?.src}
                  alt={image?.alt || `Gallery image ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = `https://placehold.co/600x450/F5E6D3/D8A274?text=Happy+Pets`;
                  }}
                />
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                whileHover={{ opacity: 1, scale: 1 }}
                className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2.5 shadow-md"
                aria-hidden="true"
              >
                <HeartIcon
                  size={18}
                  className="text-[#FFC493] fill-[#FFC493]"
                  strokeWidth={2}
                />
              </motion.div>

              <div className="absolute inset-0 bg-gradient-to-t from-[#5C3A1E]/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl" />

              {image?.alt && (
                <motion.p
                  data-imagine-id={`petgallery-caption-${idx}`}
                  initial={{ opacity: 0, y: 10 }}
                  className="absolute bottom-4 left-4 right-4 text-white text-sm font-semibold font-outfit opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow"
                >
                  {image?.alt}
                </motion.p>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}