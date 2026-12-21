import { Films } from '@/components/films';
import { DesktopRelease } from '@/components/desktop-release';
import { MobileDeck } from '@/components/mobile-deck';
import { StageEffects } from '@/components/stage-effects';
import Link from '@/components/link';
import { Backdrop } from '@/components/backdrop';
import { ArrowUpRight } from 'lucide-react';
import { Platforms } from '@/components/platforms';
import { Photo } from '@/components/photo';
import { homeTitle, homeDescription, openGraph } from '@/lib/seo';

export const metadata = {
  alternates: { canonical: '/' },
  openGraph: openGraph('/', homeTitle, homeDescription),
};

const features = [
  ['Music', 'Rotation', 'All music', '/music', 'scarlet'],
  ['Short films', 'Videos', 'Watch now', '/videos', 'neon'],
  ['Live', 'Shows', 'Tour updates', '/shows', 'microphone'],
  ['Photography', 'Gallery', 'View gallery', '/gallery', 'street'],
];

export default function Home() {
  return (
    <main id="main">
      <MobileDeck />
      <section className="marquee" id="home">
        <Backdrop />
        <StageEffects />
        <div className="signature">
          <h1>Big Suave</h1>
          <div className="cover-links">
            <Link className="button" href="/videos/rotation">
              Watch video <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <DesktopRelease />
      <Films home />
      <div className="billboard">
        {features.map(([label, name, action, url, photo], i) => (
          <Link
            id={['panel-music', 'panel-visuals', 'shows', 'gallery'][i]}
            className="feature"
            href={url}
            key={url}
          >
            <Photo
              name={photo}
              loading="lazy"
              sizes="(max-width: 700px) max(100vw, 67vh), (pointer: coarse) and (max-width: 1024px) max(100vw, 67vh), 31vw"
              alt=""
            />
            <div>
              <span>{label}</span>
              <h2>{name}</h2>
              <strong>
                {action}{' '}
                <ArrowUpRight size={15} style={{ display: 'inline' }} />
              </strong>
            </div>
          </Link>
        ))}
      </div>
      <section className="fanclub" id="signup">
        <div className="connect-copy">
          <h2>Stay connected</h2>
          <p>Follow Big Suave for new music, videos and show dates.</p>
          <Platforms />
        </div>
      </section>
    </main>
  );
}
