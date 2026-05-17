import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Home } from 'lucide-react';
import { projects } from '@/data/projects';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageTransition from '@/components/PageTransition';

function SectionBlock({ label, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
      className="grid md:grid-cols-12 gap-8 md:gap-12 py-12 border-t border-[var(--border)]"
    >
      <div className="md:col-span-3">
        <span className="label-mono text-[var(--accent)] sticky top-24">{label}</span>
      </div>
      <div className="md:col-span-8 text-[var(--foreground-muted)] text-sm leading-relaxed">
        {children}
      </div>
    </motion.div>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const lang = i18n.language;

  const currentIndex = projects.findIndex(p => p.slug === slug);
  const project = projects[currentIndex];
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-display-sm text-[var(--foreground)] mb-4">{t('notfound.title')}</h1>
          <Link to="/" className="label-mono text-[var(--accent)] hover:underline">{t('notfound.back')}</Link>
        </div>
      </div>
    );
  }

  return (
    <PageTransition>
      <Navbar />
      <main id="main-content">
        {/* Hero image — full viewport */}
        <div className="relative w-full h-screen overflow-hidden">
          <img
            src={project.image}
            alt={project.title[lang] || project.title.es}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--background)]/10 via-transparent to-[var(--background)]" />
          
          {/* Hero meta */}
          <div className="absolute bottom-0 left-0 right-0 px-6 md:px-12 pb-16">
            <span className="label-mono text-[var(--accent)] block mb-4">
              {project.category[lang] || project.category.es} · {project.year}
            </span>
            <h1 className="text-display-md text-[var(--foreground)] max-w-3xl">
              {project.title[lang] || project.title.es}
            </h1>
            <p className="text-[var(--foreground-muted)] text-sm mt-4 max-w-xl leading-relaxed">
              {project.tagline[lang] || project.tagline.es}
            </p>
          </div>
        </div>

        {/* Navigation bar — back + home buttons */}
        <div className="px-6 md:px-12 py-6 flex items-center gap-6 border-b border-[var(--border)] sticky top-16 bg-[var(--background)]/95 backdrop-blur-sm z-40">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 label-mono text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
            aria-label={t('work.back')}
          >
            <ArrowLeft size={13} />
            {t('work.back')}
          </button>
          <div className="rule-v h-4" aria-hidden="true" />
          <Link
            to="/"
            className="flex items-center gap-2 label-mono text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
          >
            <Home size={13} />
            {t('nav.home')}
          </Link>
          <div className="rule-h flex-1 hidden md:block" aria-hidden="true" />
          {/* Links */}
          <div className="flex items-center gap-4 ml-auto">
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 label-mono text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
              >
                <Github size={13} />
                {t('work.repo')}
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 label-mono text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
              >
                <ExternalLink size={13} />
                {t('work.demo')}
              </a>
            )}
          </div>
        </div>

        {/* Content — editorial long-read layout */}
        <article className="px-6 md:px-12 py-12 max-w-screen-xl mx-auto">
          <SectionBlock label={t('work.context')}>
            <p>{project.context[lang] || project.context.es}</p>
          </SectionBlock>

          <SectionBlock label={t('work.challenge')}>
            <p>{project.challenge[lang] || project.challenge.es}</p>
          </SectionBlock>

          <SectionBlock label={t('work.decisions')}>
            <p>{project.decisions[lang] || project.decisions.es}</p>
          </SectionBlock>

          <SectionBlock label={t('work.process')}>
            <p>{project.process[lang] || project.process.es}</p>
          </SectionBlock>

          <SectionBlock label={t('work.result')}>
            <p>{project.result[lang] || project.result.es}</p>
          </SectionBlock>

          {/* Stack */}
          <div className="grid md:grid-cols-12 gap-8 py-12 border-t border-[var(--border)]">
            <div className="md:col-span-3">
              <span className="label-mono text-[var(--accent)]">{t('work.stack')}</span>
            </div>
            <div className="md:col-span-8">
              <ul role="list" className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="border border-[var(--border)] px-3 py-1 font-mono text-[10px] tracking-wider uppercase text-[var(--foreground-muted)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        {/* Next / prev navigation */}
        <nav
          className="border-t border-[var(--border)] px-6 md:px-12 grid grid-cols-2"
          aria-label="Project navigation"
        >
          {prevProject ? (
            <Link
              to={`/projects/${prevProject.slug}`}
              className="py-10 flex flex-col gap-2 border-r border-[var(--border)] pr-8 group"
            >
              <span className="flex items-center gap-2 label-mono text-[var(--foreground-muted)] group-hover:text-[var(--foreground)] transition-colors">
                <ArrowLeft size={12} />
                {t('work.prev')}
              </span>
              <span className="font-display text-lg text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                {prevProject.title[lang] || prevProject.title.es}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="py-10 flex flex-col gap-2 items-end pl-8 group"
            >
              <span className="flex items-center gap-2 label-mono text-[var(--foreground-muted)] group-hover:text-[var(--foreground)] transition-colors">
                {t('work.next')}
                <ArrowRight size={12} />
              </span>
              <span className="font-display text-lg text-[var(--foreground)] text-right group-hover:text-[var(--accent)] transition-colors">
                {nextProject.title[lang] || nextProject.title.es}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </main>
      <Footer />
    </PageTransition>
  );
}