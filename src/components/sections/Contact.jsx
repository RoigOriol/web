import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

export default function Contact() {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    // EmailJS placeholder — replace with real serviceId/templateId/publicKey
    // emailjs.send('SERVICE_ID', 'TEMPLATE_ID', form, 'PUBLIC_KEY')
    //   .then(() => setStatus('success'))
    //   .catch(() => setStatus('error'));

    // Simulated for now (remove once EmailJS keys are set)
    setTimeout(() => setStatus('success'), 1200);
  };

  return (
    <section id="contact" className="px-6 md:px-12 py-24 md:py-32" aria-labelledby="contact-heading">
      <div className="border-t border-[var(--border)] pt-12">
        <span className="label-mono block mb-8">{t('contact.label')}</span>

        <div className="grid md:grid-cols-12 gap-12 md:gap-16">
          {/* Left: heading */}
          <div className="md:col-span-5">
            <motion.h2
              id="contact-heading"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-display-md text-[var(--foreground)] mb-6"
            >
              {t('contact.title')}
            </motion.h2>
            <p className="text-[var(--foreground-muted)] text-sm leading-relaxed max-w-sm">
              {t('contact.description')}
            </p>
            <div className="mt-8 flex flex-col gap-2">
              <a
                href="mailto:o.roig.hernandez@gmail.com"
                className="label-mono text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
              >
                o.roig.hernandez@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/roigoriol/"
                target="_blank"
                rel="noopener noreferrer"
                className="label-mono text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="md:col-span-6 md:col-start-7"
          >
            {status === 'success' ? (
              <div className="border border-[var(--border)] p-8">
                <span className="label-mono text-[var(--accent)] block mb-3">✓</span>
                <p className="text-[var(--foreground)] text-sm">{t('contact.success')}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
                <div className="flex flex-col gap-1">
                  <label htmlFor="name" className="label-mono">{t('contact.name')}</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="bg-transparent border-b border-[var(--border)] py-2 text-sm text-[var(--foreground)] placeholder-[var(--foreground-muted)] focus:border-[var(--accent)] outline-none transition-colors"
                    placeholder="—"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="email" className="label-mono">{t('contact.email')}</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="bg-transparent border-b border-[var(--border)] py-2 text-sm text-[var(--foreground)] placeholder-[var(--foreground-muted)] focus:border-[var(--accent)] outline-none transition-colors"
                    placeholder="—"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="message" className="label-mono">{t('contact.message')}</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className="bg-transparent border-b border-[var(--border)] py-2 text-sm text-[var(--foreground)] placeholder-[var(--foreground-muted)] focus:border-[var(--accent)] outline-none resize-none transition-colors"
                    placeholder="—"
                  />
                </div>

                {status === 'error' && (
                  <p className="label-mono text-red-500">{t('contact.error')}</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="self-start border border-[var(--foreground)] px-8 py-3 label-mono text-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)] transition-all duration-300 disabled:opacity-50"
                >
                  {status === 'sending' ? t('contact.sending') : t('contact.send')}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}