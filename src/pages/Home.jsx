import Navbar from '@/components/Navbar';
import Hero from '@/components/sections/Hero';
import Work from '@/components/sections/Work';
import Editorial from '@/components/sections/Editorial';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/Footer';
import PageTransition from '@/components/PageTransition';
import BackToTop from '@/components/BackToTop';

export default function Home() {
  return (
    <PageTransition>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Work />
        <Editorial />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </PageTransition>
  );
}