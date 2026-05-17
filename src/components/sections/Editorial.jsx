import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { editorialProjects } from '@/data/projects';

export default function Editorial() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  return (
    <section id="editorial" className="px-6 md:px-12 py-24 md:py-32" aria-labelledby="editorial-heading">
      <div className="border-t border-[var(--border)] pt-12">
        <span className="label-mono block mb-8">{t('editorial.label')}</span>

        <div className="grid md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-7">
            <h2 id="editorial-heading" className="text-display-md text-[var(--foreground)]">
              {t('editorial.title')}
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-9 flex items-end">
            <p className="text-[var(--foreground-muted)] text-sm leading-relaxed">
              {t('editorial.description')}
            </p>
          </div>
        </div>

        {/* Editorial grid */}
        <ul role="list" className="grid md:grid-cols-3 gap-px bg-[var(--border)]">
          {editorialProjects.map((item, i) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-[var(--background)] group"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title[lang] || item.title.es}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <span className="label-mono text-[var(--accent)] block mb-2">{item.year}</span>
                <h3 className="font-display text-base text-[var(--foreground)] mb-2">
                  {item.title[lang] || item.title.es}
                </h3>
                <p className="text-[var(--foreground-muted)] text-sm leading-relaxed">
                  {item.description[lang] || item.description.es}
                </p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}