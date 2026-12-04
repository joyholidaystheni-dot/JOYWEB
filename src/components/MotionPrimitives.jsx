import React, { useEffect, useRef, useState } from 'react';
import { ResponsiveImage } from './ResponsiveImage';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-[80] origin-left bg-gradient-to-r from-[#092A4C] via-[#FFC629] to-[#06172D] pointer-events-none"
      style={{ scaleX }}
    />
  );
}

/**
 * 0–1s Brand Logo Loading Curtain
 */
export function LoadingCurtain({ onComplete }) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      onComplete?.();
      return;
    }
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 520);
    return () => clearTimeout(timer);
  }, [prefersReduced, onComplete]);

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0, transition: { delay: 0.3, duration: 0.22, ease: [0.22, 1, 0.36, 1] } }}
      className="fixed inset-0 z-[100] bg-[#06172D] flex flex-col items-center justify-center pointer-events-none select-none"
    >
      <motion.div
        initial={{ opacity: 0, filter: 'blur(12px)', scale: 0.95 }}
        animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="text-center px-6"
      >
        <div className="mb-4 flex justify-center">
          <ResponsiveImage
            src="/joy-logo.jpg"
            alt="JOY HOLIDAYS Theni Logo"
            loading="eager"
            sizes="96px"
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-2 border-[#FFC629]/70 shadow-2xl"
          />
        </div>
        <div className="inline-flex items-center gap-3 mb-2">
          <span className="h-[1px] w-8 bg-[#FFC629]/70" />
          <span className="text-[11px] tracking-[0.35em] text-[#FFC629] uppercase font-semibold">
            Cumbum • Theni
          </span>
          <span className="h-[1px] w-8 bg-[#FFC629]/70" />
        </div>
        <div className="font-editorial text-3xl sm:text-5xl font-bold tracking-[0.16em] text-white">
          JOY HOLIDAYS
        </div>
        <p className="mt-2 text-xs tracking-[0.28em] text-[#EAF4FF]/75 uppercase">
          Every Journey Begins With Joy
        </p>
      </motion.div>
    </motion.div>
  );
}

/**
 * SplitText-style Kinetic Heading Reveal (word-by-word masked & blur-to-sharp entrance)
 */
export function SplitTextReveal({
  text,
  italicWord = '',
  className = '',
  as: Tag = 'h2',
  light = false,
}) {
  const prefersReduced = useReducedMotion();
  const words = String(text || '').split(' ');

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className}>
      {words.map((word, idx) => {
        const isItalic = italicWord && word.toLowerCase().includes(italicWord.toLowerCase());
        return (
          <span key={`${word}-${idx}`} className="inline-block overflow-hidden mr-[0.24em] align-bottom">
            <motion.span
              initial={{ y: '108%', opacity: 0, filter: 'blur(6px)', letterSpacing: '0.06em' }}
              whileInView={{ y: '0%', opacity: 1, filter: 'blur(0px)', letterSpacing: 'normal' }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.72,
                delay: idx * 0.055,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`inline-block will-change-transform ${
                isItalic
                  ? light
                    ? 'italic font-normal kinetic-gradient-text'
                    : 'italic font-normal text-[#092A4C]'
                  : ''
              }`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}

/**
 * Desktop-only magnetic button
 */
export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  target,
  rel,
  type = 'button',
  ariaLabel,
  strength = 0.22,
}) {
  const ref = useRef(null);
  const rectRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isFinePointer, setIsFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setIsFinePointer(mq.matches);
    const listener = (e) => setIsFinePointer(e.matches);
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, []);

  const handleMouseMove = (e) => {
    if (!isFinePointer || prefersReduced || !ref.current) return;
    const rect = rectRef.current;
    if (!rect) return;
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseEnter = () => {
    if (isFinePointer && !prefersReduced && ref.current) {
      rectRef.current = ref.current.getBoundingClientRect();
    }
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
    setOffset({ x: 0, y: 0 });
  };

  const sharedProps = {
    ref,
    onMouseEnter: handleMouseEnter,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    'aria-label': ariaLabel,
    style: {
      transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      transition:
        offset.x === 0 && offset.y === 0
          ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)'
          : 'transform 0.12s ease-out',
    },
    className: `relative inline-flex items-center justify-center group overflow-hidden will-change-transform ${className}`,
  };

  if (href) {
    return (
      <a href={href} target={target} rel={rel} {...sharedProps}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} {...sharedProps}>
      {children}
    </button>
  );
}

/**
 * 3D Perspective Tilt Card wrapper (desktop fine pointer only)
 */
export function PerspectiveTiltCard({ children, className = '', maxTilt = 5 }) {
  const ref = useRef(null);
  const rectRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e) => {
    if (prefersReduced || !ref.current) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = rectRef.current;
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * maxTilt * 2, ry: px * maxTilt * 2 });
  };

  const handleEnter = () => {
    if (!prefersReduced && ref.current) {
      rectRef.current = ref.current.getBoundingClientRect();
    }
  };

  const handleLeave = () => {
    rectRef.current = null;
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseEnter={handleEnter}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition:
          tilt.rx === 0 && tilt.ry === 0
            ? 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 0.1s ease-out',
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Desktop-only subtle custom cursor
 */
export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [isHovering, setIsHovering] = useState(false);
  const [isFormField, setIsFormField] = useState(false);
  const ringRef = useRef(null);
  const pos = useRef({ x: -100, y: -100, tx: -100, ty: -100 });

  useEffect(() => {
    if (prefersReduced) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches) return;
    setEnabled(true);

    let rafId = 0;

    const syncUnderCursor = (targetEl) => {
      if (!targetEl) {
        setIsFormField(false);
        setIsHovering(false);
        setCursorText('');
        return;
      }
      const inField = Boolean(targetEl.closest('input, textarea, select, [contenteditable="true"]'));
      setIsFormField(inField);
      const target = targetEl.closest('[data-cursor], a, button');
      if (target && !inField) {
        setIsHovering(true);
        setCursorText(target.getAttribute('data-cursor') || '');
      } else {
        setIsHovering(false);
        setCursorText('');
      }
    };

    const onMove = (e) => {
      pos.current.tx = e.clientX;
      pos.current.ty = e.clientY;
      syncUnderCursor(e.target);
    };

    const tick = () => {
      pos.current.x += (pos.current.tx - pos.current.x) * 0.22;
      pos.current.y += (pos.current.ty - pos.current.y) * 0.22;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  if (!enabled || isFormField) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[90] pointer-events-none hidden lg:flex items-center justify-center rounded-full transition-[width,height,background-color,border-color] duration-200 ${
        cursorText
          ? 'w-16 h-16 bg-[#FFC629] text-[#06172D] font-bold text-[10px] tracking-widest uppercase shadow-xl'
          : isHovering
          ? 'w-9 h-9 border border-[#FFC629] bg-[#FFC629]/15'
          : 'w-5 h-5 border border-[#092A4C]/50 bg-white/10'
      }`}
    >
      {cursorText}
    </div>
  );
}
