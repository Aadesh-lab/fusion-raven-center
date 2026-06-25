import { motion } from 'framer-motion';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  href,
}) {
  const base =
    'inline-flex items-center justify-center font-bold rounded-full shadow-md transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-[#FFC493]/40 select-none';

  const variants = {
    primary: 'bg-[#FFC493] text-white hover:bg-[#D8A274] shadow-[0_4px_18px_rgba(255,196,147,0.45)]',
    secondary: 'bg-[#FFF7EC] text-[#D8A274] border-2 border-[#D8A274] hover:bg-[#D8A274] hover:text-white',
    ghost: 'bg-transparent text-[#D8A274] hover:bg-[#FFF7EC] border border-[#FFC493]',
  };

  const sizes = {
    sm: 'text-sm px-4 py-2',
    md: 'text-base px-6 py-3',
    lg: 'text-lg px-8 py-4',
  };

  const classes = `${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${className}`;

  const motionProps = {
    whileHover: disabled ? {} : { scale: 1.05 },
    whileTap: disabled ? {} : { scale: 0.97 },
    transition: { type: 'spring', stiffness: 300, damping: 18 },
  };

  if (href) {
    return (
      <motion.a href={href} className={classes} {...motionProps}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} disabled={disabled} className={classes} {...motionProps}>
      {children}
    </motion.button>
  );
}
