import Navbar from './Navbar';
import Footer from './Footer';
import ScrollProgress from '../ui/ScrollProgress';
import AmbientParticles from '../ui/AmbientParticles';
import CursorAura from '../ui/CursorAura';
import ProgressiveScrollChrome from '../ui/ProgressiveScrollChrome';

export default function AppShell({ children }) {
  return (
    <div className="relative min-h-[100dvh] bg-canvas text-ink flex flex-col transition-colors duration-300">
      <AmbientParticles />
      <CursorAura />
      <ScrollProgress />
      <ProgressiveScrollChrome />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-lg focus:bg-btnPrimary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-btnPrimaryFg"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="relative z-10 flex-1">
        {children}
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
