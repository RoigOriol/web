import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
      className="border-t border-[var(--border)] px-6 md:px-12 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
    >
      <div className="flex items-center gap-6">
        <span className="label-mono">© {year} {t('footer.copy')}</span>
        <span className="rule-v h-4 hidden md:block" aria-hidden="true" />
        <span className="label-mono">{t('footer.made')}</span>
      </div>
      <div className="flex items-center gap-6">
        <a
          href="https://www.linkedin.com/in/roigoriol/"
          target="_blank"
          rel="noopener noreferrer"
          className="label-mono text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/RoigOriol"
          target="_blank"
          rel="noopener noreferrer"
          className="label-mono text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
        >
          GitHub
        </a>
      </div>
    </motion.footer>
  );
}