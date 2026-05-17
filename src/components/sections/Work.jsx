import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '@/data/projects';
import ProjectCard from '@/components/ProjectCard';
import ProjectFilter from '@/components/ProjectFilter';

export default function Work() {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.filterType === activeFilter);

  return (
    <section id="work" className="px-6 md:px-12 py-24 md:py-32" aria-labelledby="work-heading">
      <div className="border-t border-[var(--border)] pt-12">
        <span className="label-mono block mb-8">{t('work.label')}</span>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <h2 id="work-heading" className="text-display-md text-[var(--foreground)] mb-0">
            {t('work.title')}
          </h2>
          <ProjectFilter active={activeFilter} onChange={setActiveFilter} />
        </div>

        <motion.ul role="list" className="flex flex-col" layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.li
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16, scale: 0.98 }}
                transition={{ duration: 0.4, delay: index * 0.06, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <ProjectCard project={project} index={index} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {filtered.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="label-mono text-[var(--foreground-muted)] py-16 text-center"
          >
            —
          </motion.p>
        )}
      </div>
    </section>
  );
}