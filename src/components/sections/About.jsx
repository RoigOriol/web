import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { timeline } from '@/data/projects';

function TimelineItem({ item, index, lang }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex gap-6 md:gap-10"
    >
      {/* Vertical rule + dot */}
      <div className="flex flex-col items-center pt-1.5">
        <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] flex-shrink-0" />
        {index < timeline.length - 1 && (
          <div className="rule-v flex-1 mt-2 opacity-50" />
        )}
      </div>

      <div className="pb-10">
        <span className="label-mono text-[var(--accent)] block mb-1">{item.year}</span>
        <p className="font-display text-lg text-[var(--foreground)] leading-tight mb-1">
          {typeof item.role === 'object' ? item.role[lang] || item.role.es : item.role}
          {' '}·{' '}
          <span className="italic">
            {typeof item.company === 'object' ? item.company[lang] || item.company.es : item.company}
          </span>
        </p>
        <p className="text-[var(--foreground-muted)] text-sm leading-relaxed mt-2">
          {item.description[lang] || item.description.es}
        </p>
      </div>
    </motion.div>
  );
}

export default function About() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  return (
    <section id="about" className="px-6 md:px-12 py-24 md:py-32" aria-labelledby="about-heading">
      <div className="border-t border-[var(--border)] pt-12">
        <span className="label-mono block mb-8">{t('about.label')}</span>

        <div className="grid md:grid-cols-12 gap-12 md:gap-16">
          {/* Bio — left */}
          <div className="md:col-span-5">
            <motion.h2
              id="about-heading"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-display-md text-[var(--foreground)] mb-8"
            >
              {t('about.title')}
            </motion.h2>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-[var(--foreground-muted)] text-sm leading-relaxed mb-4">
                {t('about.bio')}
              </p>
              <p className="text-[var(--foreground-muted)] text-sm leading-relaxed">
                {t('about.bio2')}
              </p>
            </motion.div>
          </div>

          {/* Timeline — right */}
          <div className="md:col-span-6 md:col-start-7">
            <span className="label-mono block mb-8">{t('about.timeline_label')}</span>
            <div>
              {timeline.map((item, i) => (
                <TimelineItem key={item.year} item={item} index={i} lang={lang} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}