import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { skills } from '@/data/projects';

function SkillGroup({ label, items, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <span className="label-mono text-[var(--accent)] block mb-4">{label}</span>
      <ul role="list" className="flex flex-col gap-2">
        {items.map((skill) => (
          <li key={skill} className="text-[var(--foreground-muted)] text-sm border-b border-[var(--border-subtle)] pb-2 last:border-0">
            {skill}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Skills() {
  const { t } = useTranslation();

  return (
    <section id="skills" className="px-6 md:px-12 py-24 md:py-32" aria-labelledby="skills-heading">
      <div className="border-t border-[var(--border)] pt-12">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="label-mono block mb-8"
        >
          {t('skills.label')}
        </motion.span>

        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <motion.h2
              id="skills-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-display-md text-[var(--foreground)]"
            >
              {t('skills.title')}
            </motion.h2>
          </div>

          <div className="md:col-span-6 md:col-start-7 grid grid-cols-1 sm:grid-cols-3 gap-10">
            <SkillGroup label={t('skills.design')} items={skills.design} delay={0} />
            <SkillGroup label={t('skills.frontend')} items={skills.frontend} delay={0.1} />
            <SkillGroup label={t('skills.tools')} items={skills.tools} delay={0.2} />
          </div>
        </div>
      </div>
    </section>
  );
}