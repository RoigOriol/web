import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scrolls to top when navigating to a project detail page.
 * Preserves scroll position when navigating back to the home page
 * (the browser handles this natively with the history API).
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();
  const prevPathname = useRef(pathname);

  useEffect(() => {
    // Only scroll to top when going INTO a project detail page
    if (pathname.startsWith('/projects/') && !prevPathname.current.startsWith('/projects/')) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    prevPathname.current = pathname;
  }, [pathname]);

  return null;
}