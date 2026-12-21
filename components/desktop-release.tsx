import { Brand } from './platforms';
import { ArrowUpRight, Film } from 'lucide-react';
import { PlayButton } from '@/components/artist';
import Link from '@/components/link';
import { Photo } from '@/components/photo';
import { artist, release, formatTime } from '@/lib/content';

export function DesktopRelease() {
  return (
    <section
      id="music"
      className="desktop-release"
      aria-labelledby="single-title"
    >
      <div className="record-layout" id="visuals">
        <Link
          href="/music/rotation"
          className="record-sleeve"
          aria-label="Rotation single details"
        >
          <div className="vinyl" aria-hidden="true">
            <i />
          </div>
          <Photo name="scarlet" loading="lazy" sizes="29vw" alt="Big Suave in red" />
        </Link>
        <div className="single-copy">
          <p className="single-kicker">Featured single</p>
          <h2 id="single-title">{release.title}</h2>
          <p className="single-credit">
            {artist.name} <span>✦</span> {formatTime(release.duration)}
          </p>
          <div className="single-actions">
            <PlayButton>Listen now</PlayButton>
            <Link className="button" href="/videos/rotation">
              <Film size={16} />
              Watch video
            </Link>
          </div>
          <div className="single-services">
            <a href={release.spotify} target="_blank" rel="noreferrer">
              <Brand name="spotify" /> Spotify <ArrowUpRight size={14} />
            </a>
            <a href={release.youtubeMusic} target="_blank" rel="noreferrer">
              <Brand name="youtubeMusic" /> YouTube Music <ArrowUpRight size={14} />
            </a>
            <Link href="/music">
              All music <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
