import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const FILTERS = [
  { key: 'all', label: { es: 'Todo', ca: 'Tot', en: 'All' } },
  { key: 'frontend', label: { es: 'Frontend', ca: 'Frontend', en: 'Frontend' } },
  { key: 'editorial', label: { es: 'Editorial', ca: 'Editorial', en: 'Editorial' } },
];

export default function ProjectFilter({ active, onChange }) {
  const { i18n } = useTranslation();
  const lang = i18n.language;

  return (
    <div
      className="flex items-center gap-1 mb-16"
      role="group"
      aria-label="Filter projects"
    >
      {FILTERS.map((f) => (
        <button
          key={f.key}
          onClick={() => onChange(f.key)}
          className={`relative px-4 py-2 font-mono text-[10px] tracking-[0.14em] uppercase transition-colors duration-200 ${
            active === f.key
              ? 'text-[var(--foreground)]'
              : 'text-[var(--foreground-muted)] hover:text-[var(--foreground)]'
          }`}
          aria-pressed={active === f.key}
        >
          {active === f.key && (
            <motion.span
              layoutId="filter-pill"
              className="absolute inset-0 border border-[var(--accent)] opacity-60"
              style={{ borderRadius: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            />
          )}
          {f.label[lang] || f.label.es}
        </button>
      ))}
    </div>
  );
}