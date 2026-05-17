import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project, index }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const isEven = index % 2 === 0;
  const hasDetail = !!project.slug;

  const inner = (
    <div className={`grid md:grid-cols-12 gap-0 border-t border-[var(--border)] py-8 md:py-12 items-start ${hasDetail ? 'hover:border-[var(--accent)]' : ''} transition-colors duration-300`}>
      {/* Image */}
      <div className={`md:col-span-8 ${isEven ? '' : 'md:col-start-3'} relative overflow-hidden`}>
        <div className="aspect-[16/9] overflow-hidden bg-[var(--surface)]">
          <img
            src={project.image}
            alt={project.title[lang] || project.title.es}
            className={`w-full h-full object-cover grayscale transition-all duration-700 scale-100 ${hasDetail ? 'group-hover:grayscale-0 group-hover:scale-105' : ''}`}
            loading="lazy"
          />
        </div>
      </div>

      {/* Meta */}
      <div className={`md:col-span-4 ${isEven ? 'md:col-start-9' : 'md:col-start-1 md:row-start-1'} flex flex-col justify-between pt-4 md:pt-0 md:pl-8 md:pr-0 ${!isEven ? 'md:pr-8 md:pl-0' : ''}`}>
        <div>
          <span className="label-mono block mb-4">
            {String(index + 1).padStart(2, '0')} / {project.category[lang] || project.category.es}
          </span>
          <h3 className={`font-display text-xl md:text-2xl text-[var(--foreground)] mb-3 transition-colors duration-300 leading-tight ${hasDetail ? 'group-hover:text-[var(--accent)]' : ''}`}>
            {project.title[lang] || project.title.es}
          </h3>
          <p className="text-[var(--foreground-muted)] text-sm leading-relaxed">
            {project.tagline[lang] || project.tagline.es}
          </p>
        </div>

        {hasDetail && (
          <div className="mt-6 flex items-center gap-2">
            <span className="label-mono text-[var(--accent)]">{t('work.view')}</span>
            <ArrowUpRight
              size={14}
              className="text-[var(--accent)] transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
            />
          </div>
        )}

        <span className="label-mono text-[var(--border)] mt-2">{project.year}</span>
      </div>
    </div>
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {hasDetail ? (
        <Link
          to={`/projects/${project.slug}`}
          className="group block"
          aria-label={`${t('work.view')}: ${project.title[lang] || project.title.es}`}
        >
          {inner}
        </Link>
      ) : (
        <div className="block">{inner}</div>
      )}
    </motion.article>
  );
}