'use client';
import { Brand, Platforms } from './platforms';
import { usePathname } from 'next/navigation';
import Link from '@/components/link';
import { Photo } from '@/components/photo';
import { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  ArrowUpRight,
  Menu,
  X,
  Camera,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { artist, release, gallery, formatTime } from '@/lib/content';
export function track(event: string, extra: Record<string, unknown> = {}) {
  window.dispatchEvent(
    new CustomEvent('artist:analytics', {
      detail: { event, page: location.pathname, ...extra },
    }),
  );
}
const nav = ['Shows', 'Music', 'Videos', 'Gallery', 'About'];
export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    fn();
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <Link className="logo" href="/">
          Big Suave
        </Link>
        <nav aria-label="Main navigation">
          {nav.map((n) => (
            <Link
              key={n}
              aria-current={
                path?.split('/')[1] === n.toLowerCase() ? 'page' : undefined
              }
              href={'/' + n.toLowerCase()}
            >
              {n.toUpperCase()}
            </Link>
          ))}
        </nav>
        <Link className="button desktop-listen" href="/contact">
          BOOKING <ArrowUpRight size={16} />
        </Link>
        <button
          className="icon mobile-menu"
          aria-label="Open navigation"
          onClick={() => setOpen(true)}
        >
          <Menu />
        </button>
      </header>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="menu-dialog">
          <DialogTitle>Big Suave</DialogTitle>
          <DialogDescription className="sr-only">
            Main navigation
          </DialogDescription>
          {nav.map((n) => (
            <Link
              key={n}
              onClick={() => setOpen(false)}
              href={'/' + n.toLowerCase()}
            >
              {n}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)}>
            Booking
          </Link>
          <StreamingLinks />
        </DialogContent>
      </Dialog>
    </>
  );
}
export function StreamingLinks({ single = false }: { single?: boolean }) {
  return (
    <div className="streaming">
      <a
        href={single ? release.spotify : artist.spotify}
        target="_blank"
        rel="noreferrer"
        onClick={() => track('spotify_click')}
      >
        <Brand name="spotify" /> Spotify{' '}
        <ArrowUpRight size={14} className="inline-block" />
      </a>
      <a
        href={single ? release.youtubeMusic : artist.youtube}
        target="_blank"
        rel="noreferrer"
        onClick={() => track('youtube_click')}
      >
        <Brand name={single ? "youtubeMusic" : "youtube"} /> {single ? "YouTube Music" : "YouTube"}{' '}
        <ArrowUpRight size={14} className="inline-block" />
      </a>
      <a
        href={artist.instagram}
        target="_blank"
        rel="noreferrer"
        onClick={() => track('instagram_click')}
      >
        <Brand name="instagram" /> Instagram{' '}
        <ArrowUpRight size={14} className="inline-block" />
      </a>
    </div>
  );
}
export function PlayButton({
  children = 'PLAY ROTATION',
  className = 'button',
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      className={className}
      onClick={() => window.dispatchEvent(new Event('artist:play'))}
    >
      <Play size={16} fill="currentColor" />
      {children}
    </button>
  );
}
export function Player() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(release.duration);
  const [minimized, setMinimized] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const [error, setError] = useState('');
  const toggle = () => {
    const el = audio.current;
    if (!el) return;
    if (el.paused) {
      setError('');
      void el
        .play()
        .catch(() => setError('Playback unavailable. Listen on Spotify.'));
    } else el.pause();
  };
  useEffect(() => {
    const play = () => {
      setEngaged(true);
      setMinimized(false);
      const el = audio.current;
      if (el)
        void el
          .play()
          .catch(() => setError('Playback unavailable. Listen on Spotify.'));
    };
    window.addEventListener('artist:play', play);
    return () => window.removeEventListener('artist:play', play);
  }, []);
  return (
    <>
      <audio
        ref={audio}
        src="/rotation.mp3"
        preload="none"
        onPlay={() => {
          setPlaying(true);
          track('music_play', { track_name: 'Rotation' });
        }}
        onPause={() => {
          setPlaying(false);
          track('music_pause');
        }}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={() => setTime(audio.current?.currentTime ?? 0)}
        onLoadedMetadata={() => setDuration(audio.current?.duration || 111)}
        onError={() => setError('Playback unavailable. Listen on Spotify.')}
      />
      {!engaged ? null : minimized ? (
        <button
          className="restore-player button"
          onClick={() => setMinimized(false)}
        >
          ♫ ROTATION
        </button>
      ) : (
        <aside className="player" aria-label="Music player">
          <img src="/images/session/scarlet-640.webp" alt="Big Suave" />
          <div className="track-name">
            <strong>ROTATION</strong>
            <span>BIG SUAVE</span>
          </div>
          <button
            className="play-circle"
            onClick={toggle}
            aria-label={playing ? 'Pause Rotation' : 'Play Rotation'}
          >
            {playing ? (
              <Pause size={18} />
            ) : (
              <Play size={18} fill="currentColor" />
            )}
          </button>
          <span className="time">{formatTime(time)}</span>
          <input
            aria-label="Seek audio"
            type="range"
            min="0"
            max={duration}
            value={time}
            step=".1"
            onChange={(e) => {
              if (audio.current) {
                audio.current.currentTime = Number(e.target.value);
                setTime(Number(e.target.value));
              }
            }}
          />
          <span className="time">{formatTime(duration)}</span>
          <a
            className="player-stream"
            href={release.spotify}
            target="_blank"
            rel="noreferrer"
          >
            OPEN IN SPOTIFY <ArrowUpRight size={14} className="inline-block" />
          </a>
          <button
            className="icon"
            aria-label="Minimize player"
            onClick={() => setMinimized(true)}
          >
            <X size={18} />
          </button>
          {error && (
            <p className="player-error" role="alert">
              <a href={release.spotify} target="_blank" rel="noreferrer">
                {error}
              </a>
            </p>
          )}
        </aside>
      )}
    </>
  );
}
export function Video() {
  const [size, setSize] = useState<{width:number;height:number}|null>(null);
  return (
    <div className="video">
      {size ? (
        <iframe
          width={size.width}
          height={size.height}
          src={`https://www.youtube-nocookie.com/embed/${release.videoId}?autoplay=1&playsinline=1`}
          title="Big Suave — Rotation official video"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          onClick={(event) => {
            const box = event.currentTarget.getBoundingClientRect();
            setSize({width: Math.round(box.width), height: Math.round(box.height)});
            track('video_play');
          }}
          aria-label="Watch Rotation official video"
        >
          <img
            src="/images/night.webp"
            alt="Rotation official music video"
            loading="lazy"
          />
          <span className="video-play">
            <Play fill="currentColor" size={30} />
          </span>
          <span className="video-label">
            Rotation{' '}
            <small>
              OFFICIAL VIDEO <ArrowUpRight size={14} className="inline-block" />
            </small>
          </span>
        </button>
      )}
    </div>
  );
}
export function Gallery({ preview = false }: { preview?: boolean }) {
  const [index, setIndex] = useState<number | null>(null);
  const start = useRef(0);
  function move(d: number) {
    setIndex((i) =>
      i === null ? null : (i + d + gallery.length) % gallery.length,
    );
  }
  return (
    <>
      <div className="gallery-grid">
        {gallery.slice(0, preview ? 3 : gallery.length).map((im, i) => (
          <button
            key={im.src}
            onClick={() => {
              setIndex(i);
              track('gallery_open');
            }}
          >
            <Photo
              name={im.src.slice('/images/session/'.length, -'.webp'.length)}
              alt={im.alt}
              loading="lazy"
              sizes={
                im.src.includes('lounge')
                  ? '(max-width: 760px) 90vw, 56vw'
                  : '(max-width: 760px) 48vw, 30vw'
              }
            />
            <span>
              {im.caption}
              <ArrowUpRight size={18} />
            </span>
          </button>
        ))}
      </div>
      <Dialog
        open={index !== null}
        onOpenChange={(o) => {
          if (!o) setIndex(null);
        }}
      >
        <DialogContent
          className="lightbox"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') move(1);
            if (e.key === 'ArrowLeft') move(-1);
          }}
        >
          <DialogTitle>Behind the lens</DialogTitle>
          <DialogDescription>{gallery[index ?? 0].caption}</DialogDescription>
          <img
            src={gallery[index ?? 0].src}
            alt={gallery[index ?? 0].alt}
            onTouchStart={(e) => (start.current = e.changedTouches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].clientX - start.current;
              if (Math.abs(dx) > 40) move(dx < 0 ? 1 : -1);
            }}
          />
          {gallery.length > 1 && (
            <div className="lightbox-controls">
              <button
                className="icon"
                aria-label="Previous image"
                onClick={() => move(-1)}
              >
                <ChevronLeft />
              </button>
              <span>
                {(index ?? 0) + 1} / {gallery.length}
              </span>
              <button
                className="icon"
                aria-label="Next image"
                onClick={() => move(1)}
              >
                <ChevronRight />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
export function FanSignup() {
  return (
    <section className="signup" id="signup">
      <div>
        <p className="eyebrow">STAY IN THE LOOP</p>
        <h2>
          DON’T MISS
          <br />A BEAT.
        </h2>
      </div>
      <div>
        <p>
          New music. New visuals. The next move.
          <br />
          Follow Big Suave for the latest drops.
        </p>
        <a
          className="button"
          href={artist.instagram}
          target="_blank"
          rel="noreferrer"
        >
          <Camera size={17} /> FOLLOW BIG SUAVE{' '}
          <ArrowUpRight size={14} className="inline-block" />
        </a>
        <p className="fine">Email updates are not available yet.</p>
      </div>
    </section>
  );
}
export function ContactForm() {
  const [type, setType] = useState('Booking');
  const [status, setStatus] = useState('');
  return (
    <form
      className="contact-form"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const body = Array.from(data.entries())
          .map(([k, v]) => `${k}: ${v}`)
          .join('\n');
        window.location.href = `mailto:${artist.email}?subject=${encodeURIComponent(`${type} inquiry — ${data.get('Name')}`)}&body=${encodeURIComponent(body)}`;
        setStatus(
          'Your email app will open with your inquiry. Send it there to contact the team.',
        );
      }}
    >
      <div className="form-row">
        <label>
          Name
          <input name="Name" required maxLength={100} />
        </label>
        <label>
          Email
          <input name="Email" type="email" required maxLength={200} />
        </label>
      </div>
      <div className="form-row">
        <label>
          Company
          <input name="Company" maxLength={200} />
        </label>
        <label>
          Inquiry type
          <select
            name="Inquiry"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            {['Booking', 'Press', 'Management', 'Collaboration', 'General'].map(
              (t) => (
                <option key={t}>{t}</option>
              ),
            )}
          </select>
        </label>
      </div>
      {type === 'Booking' && (
        <div className="form-row">
          <label>
            Event date
            <input name="Event date" type="date" />
          </label>
          <label>
            Venue / city
            <input name="Venue / city" maxLength={200} />
          </label>
        </div>
      )}
      <label>
        Message
        <textarea name="Message" required rows={5} maxLength={5000} />
      </label>
      <p className="fine">
        This opens your email app. Your inquiry is sent only when you send the
        email.
      </p>
      <button className="button">
        PREPARE EMAIL <ArrowUpRight size={17} />
      </button>
      <p role="status">{status}</p>
    </form>
  );
}
export function Footer() {
  return (
    <footer className="site-end">
      <div className="end-content">
        <div className="end-grid">
          <div className="end-identity">
            <a className="footer-logo" href="/">
              Big Suave
            </a>
            <Platforms compact />
          </div>
          <div className="end-links">
            <h2>Explore</h2>
            <div>
              {['Music', 'Videos', 'Shows', 'Gallery', 'About'].map((n) => (
                <Link key={n} href={'/' + n.toLowerCase()}>
                  {n}
                </Link>
              ))}
            </div>
          </div>
          <div className="end-contact">
            <h2>Booking &amp; press</h2>
            <Link href="/contact">
              Book Big Suave <ArrowUpRight size={16} />
            </Link>
            <Link href="/epk">
              Press kit <ArrowUpRight size={16} />
            </Link>
            <a href={'mailto:' + artist.email}>{artist.email}</a>
          </div>
        </div>
        <div className="end-legal">
          <span>© {new Date().getFullYear()} Big Suave</span>
          <span>An iNvasion Nation artist</span>
          <div>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
