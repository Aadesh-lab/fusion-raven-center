import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const SendIcon = Icons['Send'] || Icons['HelpCircle'];
const CheckCircleIcon = Icons['CheckCircle'] || Icons['HelpCircle'];
const AlertCircleIcon = Icons['AlertCircle'] || Icons['HelpCircle'];
const LoaderIcon = Icons['Loader'] || Icons['HelpCircle'];
const PawPrintIcon = Icons['PawPrint'] || Icons['HelpCircle'];
const UserIcon = Icons['User'] || Icons['HelpCircle'];
const MailIcon = Icons['Mail'] || Icons['HelpCircle'];
const PhoneIcon = Icons['Phone'] || Icons['HelpCircle'];
const MessageSquareIcon = Icons['MessageSquare'] || Icons['HelpCircle'];

const fieldVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
};

const bannerVariants = {
  hidden: { opacity: 0, scale: 0.95, y: -12 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  exit: { opacity: 0, scale: 0.95, y: -8, transition: { duration: 0.3, ease: 'easeIn' } },
};

function PawWatermark() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {[
        { top: '8%', left: '4%', size: 64, rotate: -18, opacity: 0.07 },
        { top: '20%', right: '3%', size: 48, rotate: 22, opacity: 0.06 },
        { bottom: '12%', left: '8%', size: 56, rotate: 10, opacity: 0.07 },
        { bottom: '6%', right: '6%', size: 72, rotate: -30, opacity: 0.05 },
        { top: '50%', left: '50%', size: 120, rotate: 15, opacity: 0.04 },
      ].map((pos, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            top: pos.top,
            left: pos.left,
            right: pos.right,
            bottom: pos.bottom,
            transform: `rotate(${pos.rotate}deg)`,
            opacity: pos.opacity,
            width: pos.size,
            height: pos.size,
          }}
        >
          <PawPrintIcon size={pos.size} color="#D8A274" strokeWidth={1.2} />
        </div>
      ))}
    </div>
  );
}

export default function ContactLeadForm({ onSubmit }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [focusedField, setFocusedField] = useState(null);
  const formRef = useRef(null);

  function validate() {
    const errs = {};
    if (!form?.name?.trim()) errs.name = 'Please enter your name.';
    if (!form?.email?.trim()) {
      errs.email = 'Please enter your email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form?.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!form?.message?.trim()) errs.message = 'Please write us a message.';
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus('loading');
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Server error');
      setStatus('success');
      setForm({ name: '', email: '', phone: '', message: '' });
      onSubmit?.({ ...form });
    } catch {
      setStatus('error');
    }
  }

  function handleChange(e) {
    const { name, value } = e.currentTarget;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors?.[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  const isLoading = status === 'loading';

  const inputBase =
    'w-full rounded-2xl border bg-white/80 px-5 py-4 text-[#5C3D1E] placeholder-[#C9A882] font-[Quicksand] text-base outline-none transition-all duration-200';
  const inputIdle = 'border-[#E8D0B4] shadow-sm';
  const inputFocus = 'border-[#D8A274] shadow-[0_0_0_3px_rgba(216,162,116,0.18)] ring-0';
  const inputError = 'border-[#E07A5F] shadow-[0_0_0_3px_rgba(224,122,95,0.14)]';

  function getInputClass(name) {
    if (errors?.[name]) return `${inputBase} ${inputError}`;
    if (focusedField === name) return `${inputBase} ${inputFocus}`;
    return `${inputBase} ${inputIdle}`;
  }

  return (
    <section
      id="contact"
      className="relative w-full bg-[#FFF7EC] py-20 px-4 overflow-hidden"
    >
      <PawWatermark />

      <div className="relative z-10 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-[0_8px_40px_rgba(216,162,116,0.18)] border border-[#F0DEC8] p-10 md:p-14">

            <AnimatePresence mode="wait">
              {status === 'success' && (
                <motion.div
                  key="success-banner"
                  variants={bannerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="mb-8 flex items-center gap-3 rounded-2xl bg-[#FFF3E8] border border-[#F5C8A0] px-6 py-4"
                  role="alert"
                >
                  <CheckCircleIcon size={22} className="text-[#D8A274] shrink-0" />
                  <p data-imagine-id="contactleadform-success-message" className="text-[#8B5E3C] font-[Quicksand] font-semibold text-sm">
                    Thank you! We'll be in touch soon.
                  </p>
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div
                  key="error-banner"
                  variants={bannerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="mb-8 flex items-center gap-3 rounded-2xl bg-[#FFF0EC] border border-[#F5B8A0] px-6 py-4"
                  role="alert"
                >
                  <AlertCircleIcon size={22} className="text-[#E07A5F] shrink-0" />
                  <p data-imagine-id="contactleadform-error-message" className="text-[#8B3C2C] font-[Quicksand] font-semibold text-sm">
                    Something went wrong. Please try again.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              custom={0}
              variants={fieldVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mb-8"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-[#FFC493]/30 flex items-center justify-center">
                  <PawPrintIcon size={18} className="text-[#D8A274]" />
                </div>
                <span data-imagine-id="contactleadform-eyebrow" className="text-[#C9A882] font-[Quicksand] font-semibold text-sm tracking-widest uppercase">
                  Get in Touch
                </span>
              </div>
              <h2 data-imagine-id="contactleadform-heading" className="text-3xl md:text-4xl font-[Merriweather] font-bold text-[#5C3D1E] leading-snug mt-3">
                Let's Connect &amp; Care!
              </h2>
              <p data-imagine-id="contactleadform-subheading" className="text-[#A07850] font-[Quicksand] text-base mt-2 leading-relaxed">
                Tell us about your pet and we'll reach out to craft the perfect care plan.
              </p>
            </motion.div>

            <form ref={formRef} onSubmit={handleSubmit} noValidate>
              <div className="flex flex-col gap-6">

                <motion.div
                  custom={1}
                  variants={fieldVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <label
                    htmlFor="cf-name"
                    data-imagine-id="contactleadform-label-name"
                    className="flex items-center gap-2 mb-2 text-[#8B5E3C] font-[Quicksand] font-semibold text-sm"
                  >
                    <UserIcon size={14} className="text-[#D8A274]" />
                    Name
                  </label>
                  <input
                    id="cf-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={form?.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    disabled={isLoading}
                    aria-invalid={!!errors?.name}
                    aria-describedby={errors?.name ? 'cf-name-error' : undefined}
                    className={getInputClass('name')}
                  />
                  <AnimatePresence>
                    {errors?.name && (
                      <motion.p
                        id="cf-name-error"
                        key="name-err"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                        data-imagine-id="contactleadform-error-name"
                        className="mt-2 text-xs text-[#E07A5F] font-[Quicksand] font-medium"
                      >
                        {errors?.name}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                <motion.div
                  custom={2}
                  variants={fieldVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <label
                    htmlFor="cf-email"
                    data-imagine-id="contactleadform-label-email"
                    className="flex items-center gap-2 mb-2 text-[#8B5E3C] font-[Quicksand] font-semibold text-sm"
                  >
                    <MailIcon size={14} className="text-[#D8A274]" />
                    Email
                  </label>
                  <input
                    id="cf-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="your@email.com"
                    value={form?.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    disabled={isLoading}
                    aria-invalid={!!errors?.email}
                    aria-describedby={errors?.email ? 'cf-email-error' : undefined}
                    className={getInputClass('email')}
                  />
                  <AnimatePresence>
                    {errors?.email && (
                      <motion.p
                        id="cf-email-error"
                        key="email-err"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                        data-imagine-id="contactleadform-error-email"
                        className="mt-2 text-xs text-[#E07A5F] font-[Quicksand] font-medium"
                      >
                        {errors?.email}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                <motion.div
                  custom={3}
                  variants={fieldVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <label
                    htmlFor="cf-phone"
                    data-imagine-id="contactleadform-label-phone"
                    className="flex items-center gap-2 mb-2 text-[#8B5E3C] font-[Quicksand] font-semibold text-sm"
                  >
                    <PhoneIcon size={14} className="text-[#D8A274]" />
                    Phone
                    <span data-imagine-id="contactleadform-label-phone-optional" className="text-[#C9A882] font-normal">(optional)</span>
                  </label>
                  <input
                    id="cf-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+1 (555) 000-0000"
                    value={form?.phone}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField(null)}
                    disabled={isLoading}
                    className={getInputClass('phone')}
                  />
                </motion.div>

                <motion.div
                  custom={4}
                  variants={fieldVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <label
                    htmlFor="cf-message"
                    data-imagine-id="contactleadform-label-message"
                    className="flex items-center gap-2 mb-2 text-[#8B5E3C] font-[Quicksand] font-semibold text-sm"
                  >
                    <MessageSquareIcon size={14} className="text-[#D8A274]" />
                    Message
                  </label>
                  <textarea
                    id="cf-message"
                    name="message"
                    rows={5}
                    placeholder="Tell us about your pet — breed, age, and what you need…"
                    value={form?.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    disabled={isLoading}
                    aria-invalid={!!errors?.message}
                    aria-describedby={errors?.message ? 'cf-message-error' : undefined}
                    className={`${getInputClass('message')} resize-none`}
                  />
                  <AnimatePresence>
                    {errors?.message && (
                      <motion.p
                        id="cf-message-error"
                        key="msg-err"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                        data-imagine-id="contactleadform-error-message"
                        className="mt-2 text-xs text-[#E07A5F] font-[Quicksand] font-medium"
                      >
                        {errors?.message}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                <motion.div
                  custom={5}
                  variants={fieldVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileHover={isLoading ? {} : { scale: 1.02, boxShadow: '0 8px 32px rgba(216,162,116,0.38)' }}
                    whileTap={isLoading ? {} : { scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 340, damping: 22 }}
                    data-imagine-id="contactleadform-submit-btn"
                    className="w-full flex items-center justify-center gap-3 rounded-2xl bg-[#D8A274] hover:bg-[#C9906A] disabled:opacity-60 disabled:cursor-not-allowed text-white font-[Quicksand] font-bold text-base py-4 px-8 shadow-[0_4px_20px_rgba(216,162,116,0.32)] transition-colors duration-200"
                    aria-live="polite"
                  >
                    {isLoading ? (
                      <>
                        <LoaderIcon size={18} className="animate-spin" />
                        <span data-imagine-id="contactleadform-btn-loading-text">Sending…</span>
                      </>
                    ) : (
                      <>
                        <SendIcon size={18} />
                        <span data-imagine-id="contactleadform-btn-text">Send Message</span>
                      </>
                    )}
                  </motion.button>
                </motion.div>

              </div>
            </form>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
