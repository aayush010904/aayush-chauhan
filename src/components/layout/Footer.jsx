import { ArrowUp, Headphones } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useMusicModal } from '../../context/MusicContext';

function PixelSparkIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="7" y="1" width="2" height="4" fill="#FF703A" />
      <rect x="7" y="11" width="2" height="4" fill="#FF703A" />
      <rect x="1" y="7" width="4" height="2" fill="#FF703A" />
      <rect x="11" y="7" width="4" height="2" fill="#FF703A" />
      <rect x="5" y="5" width="2" height="2" fill="#FBFBF9" />
      <rect x="9" y="5" width="2" height="2" fill="#FBFBF9" />
      <rect x="5" y="9" width="2" height="2" fill="#FBFBF9" />
      <rect x="9" y="9" width="2" height="2" fill="#FBFBF9" />
      <rect x="7" y="7" width="2" height="2" fill="#FF703A" />
    </svg>
  );
}

export default function Footer() {
  const { openMusicDrawer } = useMusicModal();
  const location = useLocation();
  const isDetailPage =
    location.pathname.startsWith('/projects/') || location.pathname.startsWith('/research/');

  function scrollToLab() {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  }

  return (
    <footer
      className={
        isDetailPage
          ? 'relative z-20 bg-[#121420] text-[#FBFBF9]'
          : 'absolute bottom-0 inset-x-0 z-20 bg-gradient-to-b from-transparent via-[#121420]/55 to-[#121420]/90 text-[#FBFBF9]'
      }
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8 pt-6 pb-4 flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Left: Spark mark + human credit */}
        <div className="inline-flex items-center gap-2 text-xs text-[#E4E2EC]">
          <PixelSparkIcon />
          <span>
            <strong className="font-medium text-[#FBFBF9]">Aayush Chauhan</strong>, New Delhi
          </span>
        </div>

        {/* Center: Music drawer trigger */}
        <button
          type="button"
          onClick={openMusicDrawer}
          className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-[#FBFBF9] hover:bg-white/20 transition-colors cursor-pointer"
        >
          <Headphones size={13} className="text-[#FF703A]" aria-hidden="true" />
          <span>Off-hours: Listening / Making Music</span>
        </button>

        {/* Right: Copyright + Back to lab */}
        <div className="inline-flex items-center gap-3">
          <span className="font-mono text-xs text-[#D3CCE0] tabular-nums">
            © {new Date().getFullYear()}
          </span>
          <button
            type="button"
            onClick={scrollToLab}
            aria-label="Back to lab at top of page"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-[#FBFBF9] hover:bg-white/20 transition-colors cursor-pointer"
          >
            <ArrowUp size={12} aria-hidden="true" />
            <span>Back to lab</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
