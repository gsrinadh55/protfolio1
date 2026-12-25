import React, { useEffect, useRef, useState } from 'react';

/* ---------- 1. Cursor Glow (desktop fine pointer only) ---------- */
export const CursorGlow: React.FC = () => {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return;

    const el = glowRef.current;
    if (!el) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.3;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;
    let active = false;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        active = true;
        el.style.opacity = '1';
      }
    };

    const onLeave = () => {
      active = false;
      el.style.opacity = '0';
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      el.style.transform = `translate3d(${currentX - 260}px, ${currentY - 260}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 h-[520px] w-[520px] rounded-full opacity-0 transition-opacity duration-500 hidden md:block"
      style={{
        background:
          'radial-gradient(circle, rgba(232, 168, 56, 0.085) 0%, rgba(232, 168, 56, 0.025) 38%, transparent 70%)',
        willChange: 'transform',
      }}
    />
  );
};

/* ---------- 2. Animated Gradient / Blob Background ---------- */
interface AmbientMeshProps {
  variant?: 'hero' | 'section' | 'contact';
}

export const AmbientMesh: React.FC<AmbientMeshProps> = ({ variant = 'hero' }) => {
  if (variant === 'hero') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="bg-subtle-grid absolute inset-0 opacity-80" />
        <div
          className="animate-blob-a absolute -top-28 -left-24 h-[460px] w-[460px] rounded-full blur-[110px]"
          style={{
            background:
              'radial-gradient(circle, rgba(232, 168, 56, 0.22) 0%, rgba(232, 168, 56, 0) 70%)',
          }}
        />
        <div
          className="animate-blob-b absolute top-12 -right-28 h-[520px] w-[520px] rounded-full blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(164, 114, 42, 0.20) 0%, rgba(78, 86, 128, 0.14) 50%, transparent 74%)',
          }}
        />
        <div
          className="animate-blob-c absolute bottom-0 left-1/3 h-[380px] w-[380px] rounded-full blur-[110px]"
          style={{
            background:
              'radial-gradient(circle, rgba(84, 92, 128, 0.16) 0%, transparent 72%)',
          }}
        />
      </div>
    );
  }

  if (variant === 'contact') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="animate-blob-b absolute -bottom-32 left-1/4 h-[460px] w-[460px] rounded-full blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(232, 168, 56, 0.18) 0%, transparent 72%)',
          }}
        />
        <div
          className="animate-blob-a absolute top-0 right-10 h-[360px] w-[360px] rounded-full blur-[110px]"
          style={{
            background:
              'radial-gradient(circle, rgba(92, 102, 140, 0.14) 0%, transparent 72%)',
          }}
        />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="animate-blob-c absolute top-16 -right-32 h-[420px] w-[420px] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(232, 168, 56, 0.10) 0%, transparent 72%)',
        }}
      />
      <div
        className="animate-blob-a absolute bottom-12 -left-32 h-[380px] w-[380px] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(82, 92, 130, 0.11) 0%, transparent 72%)',
        }}
      />
    </div>
  );
};

/* ---------- 3. Staggered Scroll-Reveal Wrapper ---------- */
interface RevealProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delayMs = 0,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-block ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
};

/* ---------- 4. 3D Hover Tilt Card with Specular Glow ---------- */
interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  maxTilt = 6,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const canTiltRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    canTiltRef.current =
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTiltRef.current) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * maxTilt * 2;
    const ry = (px - 0.5) * maxTilt * 2;

    card.style.transition = 'transform 110ms ease-out, border-color 220ms ease';
    card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -5px, 0)`;

    if (glowRef.current) {
      glowRef.current.style.opacity = '1';
      glowRef.current.style.background = `radial-gradient(360px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(232, 168, 56, 0.14), transparent 62%)`;
    }
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (card) {
      card.style.transition = 'transform 480ms cubic-bezier(0.16, 1, 0.3, 1), border-color 220ms ease';
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
    }
    if (glowRef.current) {
      glowRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300"
      />
      {children}
    </div>
  );
};

/* ---------- 5. Animated Scroll Counter ---------- */
interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  suffix?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  decimals = 0,
  suffix = '',
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplay(value);
      return;
    }

    const startCount = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const duration = 1250;
      const startTime = performance.now();

      const frame = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(value * eased);
        if (progress < 1) {
          window.requestAnimationFrame(frame);
        } else {
          setDisplay(value);
        }
      };

      window.requestAnimationFrame(frame);
    };

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      startCount();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startCount();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
};
