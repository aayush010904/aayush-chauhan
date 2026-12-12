import { ArrowUpRight, Disc3, Headphones } from 'lucide-react';
import { artistProfile, tracks } from '../../data/portfolioData';
import { useMusicModal } from '../../context/MusicContext';
import Dialog from '../ui/Dialog';

export function MusicDrawer() {
  const { isOpen, closeMusicDrawer } = useMusicModal();

  return (
    <Dialog
      open={isOpen}
      onClose={closeMusicDrawer}
      variant="dark"
      title="Off-hours: Listening & Making Music"
      className="max-w-2xl"
    >
      <div className="shrink-0 flex flex-wrap items-center justify-between gap-3 bg-white/[0.04] pl-5 sm:pl-6 pr-16 sm:pr-20 pt-5 pb-4">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#FF703A]">
            <Headphones size={13} aria-hidden="true" />
            <span>Off-hours audio lab</span>
          </div>
          <h2 className="mt-1 font-serif text-2xl sm:text-3xl leading-tight text-[#FBFBF9]">
            Off-hours: Listening &amp; Making Music
          </h2>
        </div>

        <a
          href={artistProfile.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-1.5 text-xs font-medium text-[#FBFBF9] hover:bg-white/20 transition-colors whitespace-nowrap"
        >
          <span>Open Spotify Profile</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-6 space-y-4">
        <div className="rounded-2xl bg-white/[0.07] backdrop-blur-md p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#FBFBF9]">
              <Disc3 size={14} className="text-[#FF703A]" aria-hidden="true" />
              <span>Artist profile, {artistProfile.name}</span>
            </div>
            <span className="font-mono text-[11px] text-[#D3CCE0]">Spotify</span>
          </div>
          <iframe
            title={`${artistProfile.name} on Spotify`}
            src={artistProfile.spotifyUri}
            width="100%"
            height="152"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="w-full rounded-xl bg-[#070B1C]/80"
          />
        </div>

        {tracks.map((track) => (
          <div
            key={track.id}
            className="rounded-2xl bg-white/[0.07] backdrop-blur-md p-4"
          >
            <div className="mb-3 flex items-baseline justify-between gap-2">
              <div>
                <h3 className="text-sm font-medium text-[#FBFBF9]">
                  {track.title}
                </h3>
                <p className="text-xs text-[#D3CCE0]">{track.description}</p>
              </div>
              <span className="font-mono text-xs text-[#FF703A]">
                {track.type}
              </span>
            </div>
            <iframe
              title={`${track.title}, ${artistProfile.name} on Spotify`}
              src={track.spotifyUri}
              width="100%"
              height="152"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="w-full rounded-xl bg-[#070B1C]/80"
            />
          </div>
        ))}
      </div>
    </Dialog>
  );
}

export default MusicDrawer;
