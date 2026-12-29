import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'glass' | 'ghost';
  shape?: 'chamfer-sm' | 'trapezoid' | 'sharp';
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
  reducedMotion?: boolean;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  onClick,
  href,
  target,
  rel,
  type = 'button',
  variant = 'primary',
  shape = 'chamfer-sm',
  className = '',
  ariaLabel,
  disabled = false,
  reducedMotion = false,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 280, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 280, damping: 20, mass: 0.4 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || disabled || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    rawX.set(Math.max(-6, Math.min(6, offsetX * 0.16)));
    rawY.set(Math.max(-5, Math.min(5, offsetY * 0.16)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const shapeClass = `lg-shape-${shape}`;

  const variantClasses = {
    primary:
      'bg-[#282725] text-[#F8F8F4] hover:bg-[#3A3733] border border-[#282725] shadow-[0_10px_24px_rgba(40,39,37,0.16)]',
    glass:
      'lg-surface text-[#282725] hover:bg-white/60 border border-white/80',
    ghost:
      'bg-transparent text-[#282725] border border-[#282725]/25 hover:border-[#D97E70] hover:text-[#282725]',
  }[variant];

  const innerContent = (
    <span
      className={`group relative inline-flex min-h-[44px] items-center justify-center gap-2.5 px-5 py-2.5 font-display text-sm font-semibold tracking-wide transition-colors duration-200 ${shapeClass} ${variantClasses} ${className}`}
    >
      {/* Subtle warm coral accent edge on primary variant */}
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#F1A397] via-[#F4C5A8] to-[#F1A397] opacity-90 transition-opacity duration-200 group-hover:opacity-100"
        />
      )}
      {children}
    </span>
  );

  return (
    <motion.div
      ref={ref}
      style={reducedMotion ? undefined : { x, y }}
      whileTap={reducedMotion || disabled ? undefined : { scale: 0.965 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97E70]"
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className="inline-block cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97E70]"
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
};
