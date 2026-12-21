import { Discography } from '@/components/discography';
import { Films } from '@/components/films';
import { ArrowUpRight, Download } from 'lucide-react';
import { PageShell } from '@/components/page-shell';
import Link from '@/components/link';
import { notFound } from 'next/navigation';
import { artist, release } from '@/lib/content';
import {
  PlayButton,
  StreamingLinks,
  Video,
  Gallery,
  ContactForm,
} from '@/components/artist';
const pages: Record<
  string,
  { title: string; eyebrow: string; description?: string }
> = {
  music: { title: 'Music', eyebrow: 'Big Suave · Discography' },
  'music/rotation': { title: 'Rotation', eyebrow: 'Big Suave · Single' },
  videos: { title: 'Videos', eyebrow: 'Big Suave · Visuals' },
  'videos/rotation': {
    title: 'Rotation',
    eyebrow: 'Big Suave · Official video',
  },
  shows: { title: 'Shows', eyebrow: 'Big Suave · Live' },
  about: { title: 'About', eyebrow: 'Big Suave · The artist' },
  gallery: { title: 'Gallery', eyebrow: 'Big Suave · Photography' },
  epk: { title: 'Press kit', eyebrow: 'Big Suave · Media' },
  contact: { title: 'Contact', eyebrow: 'Big Suave · Booking & press' },
  privacy: { title: 'Privacy', eyebrow: 'Big Suave · Website' },
  terms: { title: 'Terms', eyebrow: 'Big Suave · Website' },
};
export function generateStaticParams() {
  return Object.keys(pages).map((s) => ({ slug: s.split('/') }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const key = slug.join('/');
  return {
    title: pages[key]?.title.replace('.', '') ?? 'Not found',
    alternates: { canonical: '/' + key },
    description:
      pages[key]?.description ??
      `${pages[key]?.title} Explore the official Big Suave website.`,
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const key = slug.join('/');
  const page = pages[key];
  if (!page) notFound();
  return (
    <PageShell {...page}>
      {key === 'music' ? <Discography /> : key === 'music/rotation' ? (
        <section className="section release-section">
          <div className="release-art">
            <img
              src="/images/session/scarlet.webp"
              alt="Big Suave promotional photograph"
            />
          </div>
          <div>
            <p className="eyebrow">SINGLE · 1:51</p>
            <h2>{artist.name}</h2>
            <PlayButton />
            <StreamingLinks single />
            <Link className="text-link" href="/videos/rotation">
              Official video <ArrowUpRight size={14} className="inline-block" />
            </Link>
          </div>
        </section>
      ) : key.startsWith('videos') ? (
        <section className="page-content">
          {key === 'videos' && <Films />}
          <Video />
          <div className="section-heading">
            <h2>{key === 'videos' ? release.title : artist.name}</h2>
            <a className="text-link" href={`https://www.youtube.com/watch?v=${release.videoId}`} target="_blank" rel="noopener noreferrer">
              Watch on YouTube{' '}
              <ArrowUpRight size={14} className="inline-block" />
            </a>
          </div>
        </section>
      ) : key === 'about' ? (
        <section className="section story">
          <div className="story-image">
            <img
              src="/images/session/window.webp"
              alt="Big Suave in sunglasses, seated by a window"
            />
          </div>
          <div>
            <p className="eyebrow">Miami, Florida</p>
            <h2>Big Suave</h2>
            <p className="story-copy">{artist.bio}</p>
            <Link className="button" href="/epk">
              Explore the press kit
            </Link>
          </div>
        </section>
      ) : key === 'shows' ? (
        <section className="page-content tour">
          <img
            src="/images/session/microphone.webp"
            alt="Big Suave by a broadcast microphone"
          />
          <div>
            <p className="eyebrow">Tour dates</p>
            <h2>No upcoming shows</h2>
            <p className="story-copy">
              Follow Big Suave on Instagram for new dates and ticket
              announcements.
            </p>
            <div className="download-row">
              <a className="button" href={artist.instagram}>
                Instagram <ArrowUpRight size={14} className="inline-block" />
              </a>
              <Link className="button outline" href="/contact">
                Book Big Suave
              </Link>
            </div>
          </div>
        </section>
      ) : key === 'gallery' ? (
        <section className="page-content">
          <Gallery />
        </section>
      ) : key === 'contact' ? (
        <section className="page-content inquiries">
          <div>
            <h2>Get in touch</h2>
            <p className="story-copy">
              For booking, press, management or collaborations, contact Big
              Suave’s team.
            </p>
            <p>
              <a className="text-link" href={'mailto:' + artist.email}>
                {artist.email}{' '}
                <ArrowUpRight size={14} className="inline-block" />
              </a>
            </p>
          </div>
          <ContactForm />
        </section>
      ) : key === 'epk' ? (
        <section className="page-content">
          <div className="story">
            <img
              style={{
                width: '100%',
                maxHeight: 550,
                objectFit: 'cover',
                objectPosition: 'center 30%',
              }}
              src="/images/session/coral.webp"
              alt="Big Suave official portrait"
            />
            <div>
              <h2>Big Suave</h2>
              <p className="story-copy">{artist.bio}</p>
              <p>Miami, Florida · An iNvasion Nation artist</p>
              <div className="download-row">
                <a className="button" href="/big-suave-bio.txt" download>
                  DOWNLOAD BIO <Download size={15} />
                </a>
                <a
                  className="button outline"
                  href="/big-suave-press.jpg"
                  download
                >
                  PRESS PHOTO <Download size={15} />
                </a>
              </div>
              <p className="fine">
                Contact the team for photo credits, usage permissions, the full
                press kit, and technical rider.
              </p>
              <a className="text-link" href={'mailto:' + artist.email}>
                BOOKING & PRESS{' '}
                <ArrowUpRight size={14} className="inline-block" />
              </a>
              <StreamingLinks />
            </div>
          </div>
          <div style={{ marginTop: 70 }}>
            <p className="eyebrow">FEATURED MUSIC VIDEO</p>
            <Video />
          </div>
        </section>
      ) : (
        <section className="page-content prose">
          {key === 'privacy' ? (
            <>
              <h2>Your privacy</h2>
              <p>
                This website provides music, videos, artist photography, and
                contact information for Big Suave. The contact form prepares an
                email in your own email application. This website does not store
                your inquiry.
              </p>
              <h2>Audio, videos and external services</h2>
              <p>
                Audio plays directly from this site. YouTube content loads after
                you select play. These providers and linked services, including
                Spotify and Instagram, apply their own privacy policies. The
                site host may process technical access logs for operation and
                security.
              </p>
              <h2>Contact</h2>
              <p>
                For privacy questions, email{' '}
                <a href={'mailto:' + artist.email}>{artist.email}</a>.
              </p>
            </>
          ) : (
            <>
              <h2>Website use</h2>
              <p>
                This website is provided for discovering Big Suave’s music and
                connecting with the artist’s team. Artist music, photos, and
                branding remain the property of their respective owners.
                Downloads do not grant permission for commercial reuse.
              </p>
              <h2>External links</h2>
              <p>
                Streaming, social, and video services are operated by third
                parties. Any future ticket purchases are subject to the ticket
                provider’s terms. Shows will be listed only when confirmed.
              </p>
              <h2>Inquiries</h2>
              <p>
                Contact <a href={'mailto:' + artist.email}>{artist.email}</a>{' '}
                for permissions and booking.
              </p>
            </>
          )}
        </section>
      )}
    </PageShell>
  );
}
