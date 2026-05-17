import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const STATEMENTS_KEYS = ['hero.statement1', 'hero.statement2', 'hero.statement3'];

export default function Hero() {
  const { t } = useTranslation();
  const shouldReduce = useReducedMotion();
  const [activeStatement, setActiveStatement] = useState(0);

  // Rotate the "hybrid statement" every 2.5s
  useEffect(() => {
    if (shouldReduce) return;
    const id = setInterval(() => {
      setActiveStatement(s => (s + 1) % STATEMENTS_KEYS.length);
    }, 2500);
    return () => clearInterval(id);
  }, [shouldReduce]);

  return (
    <section
      className="min-h-screen flex flex-col justify-between pt-24 pb-12 px-6 md:px-12 relative"
      aria-label="Hero"
    >
      {/* Top row: Name + rotating statement */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 md:gap-0 flex-1 pt-8 md:pt-16">
        
        {/* Name — massive display */}
        <motion.div
          initial={shouldReduce ? { opacity: 0 } : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          className="md:w-3/5"
        >
          <h1 className="text-display text-[var(--foreground)] leading-none">
            <span className="block">Oriol</span>
            <span className="block italic text-[var(--accent)]">Roig</span>
          </h1>
        </motion.div>

        {/* Right column: role + rotating statement */}
        <motion.div
          initial={shouldReduce ? { opacity: 0 } : { opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="md:w-2/5 md:pt-4 flex flex-col gap-6"
        >
          <div>
            <span className="label-mono block mb-2">{t('hero.location')}</span>
            <span className="label-mono block">{t('hero.role')}</span>
          </div>

          {/* Rotating statement */}
          <div className="overflow-hidden h-12 md:h-16 relative" aria-live="polite" aria-atomic="true">
            {STATEMENTS_KEYS.map((key, i) => (
              <motion.span
                key={key}
                className="font-display text-2xl md:text-3xl text-[var(--foreground-muted)] italic absolute left-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: activeStatement === i ? 1 : 0,
                  y: activeStatement === i ? 0 : -20,
                }}
                transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                aria-hidden={activeStatement !== i}
              >
                {t(key)}
              </motion.span>
            ))}
          </div>

          {/* Vertical rule + tagline */}
          <div className="flex gap-4 items-start mt-4">
            <div className="rule-v self-stretch mt-1" aria-hidden="true" />
            <p className="text-[var(--foreground-muted)] text-sm leading-relaxed max-w-xs">
              {t('hero.tagline')}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Bottom row: CTA */}
      <motion.div
        initial={shouldReduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className="flex items-center gap-6 mt-12"
      >
        <a
          href="#work"
          className="flex items-center gap-3 group"
          aria-label={t('hero.cta')}
        >
          <span className="label-mono text-[var(--foreground-muted)] group-hover:text-[var(--foreground)] transition-colors">
            {t('hero.cta')}
          </span>
          <motion.div
            animate={shouldReduce ? {} : { y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          >
            <ArrowDown size={14} className="text-[var(--accent)]" />
          </motion.div>
        </a>

        {/* Hairline rule extending right */}
        <div className="rule-h flex-1 hidden md:block" aria-hidden="true" />
      </motion.div>

      {/* Subtle grid lines in background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="rule-v absolute left-1/3 top-0 h-full opacity-30 hidden lg:block" />
        <div className="rule-v absolute left-2/3 top-0 h-full opacity-30 hidden lg:block" />
      </div>
    </section>
  );
}