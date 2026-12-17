import { motion } from 'framer-motion';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  disabled = false,
  onClick,
  title,
}) {
  const variantClass = {
    primary: 'nb-btn-primary',
    secondary: 'nb-btn-secondary',
    coral: 'nb-btn-coral',
    dark: 'nb-btn-dark',
    ghost: 'nb-btn-secondary',
  }[variant] || 'nb-btn-primary';

  const sizeClass = size === 'sm' ? 'nb-btn-sm' : '';

  return (
    <motion.button
      type={type}
      title={title}
      onClick={onClick}
      disabled={disabled}
      className={`nb-btn ${variantClass} ${sizeClass} ${disabled ? 'opacity-60 cursor-not-allowed' : ''} ${className}`}
      whileTap={disabled ? {} : { scale: 0.98 }}
    >
      {children}
    </motion.button>
  );
}
