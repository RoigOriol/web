import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '@/components/Navbar';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <>
      <Navbar />
      <main className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <span className="label-mono text-[var(--accent)] block mb-6">404</span>
          <h1 className="text-display-sm text-[var(--foreground)] mb-8">{t('notfound.title')}</h1>
          <Link
            to="/"
            className="label-mono border border-[var(--foreground)] px-6 py-3 text-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)] transition-all duration-300 inline-block"
          >
            {t('notfound.back')}
          </Link>
        </div>
      </main>
    </>
  );
}