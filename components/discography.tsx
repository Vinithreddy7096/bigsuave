import { ArrowUpRight, Search } from 'lucide-react';
import { artist, release, formatTime } from '@/lib/content';
import { Brand } from './platforms';
import Link from './link';

const songs = [
  {
    title: 'I LIKE',
    slug: 'i-like',
    duration: 116,
    spotify: 'https://open.spotify.com/track/34H0eg3Auda9gBbOdbyeJJ',
    youtubeMusic: 'https://music.youtube.com/watch?v=D9pk99IipDM',
  },
  {
    title: 'CUNT',
    slug: 'cunt',
    duration: 144,
    spotify: 'https://open.spotify.com/track/0dU7l9sq6iXeSvx0BVBGwX',
    youtubeMusic: 'https://music.youtube.com/watch?v=pgfvcXCa9sQ',
  },
  {
    title: "That's Right",
    slug: 'thats-right',
    duration: 67,
    spotify: 'https://open.spotify.com/track/0jUTZbxsoZLAq3DPMFh5kc',
    youtubeMusic: null,
  },
  release,
];

function Services({
  item,
}: {
  item: { spotify: string; youtubeMusic: string | null; title: string };
}) {
  const query = encodeURIComponent(artist.name + ' ' + item.title);
  return (
    <div className="catalog-services">
      <a
        href={item.spotify}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={item.title + ' on Spotify'}
      >
        <Brand name="spotify" /> Spotify <ArrowUpRight size={14} />
      </a>
      <a
        href={
          item.youtubeMusic ?? 'https://music.youtube.com/search?q=' + query
        }
        target="_blank"
        rel="noopener noreferrer"
        aria-label={
          item.youtubeMusic
            ? item.title + ' on YouTube Music'
            : 'Search YouTube Music for ' + item.title
        }
      >
        <Brand name="youtubeMusic" />{' '}
        {item.youtubeMusic ? 'YouTube Music' : 'Search YT Music'}{' '}
        {item.youtubeMusic ? <ArrowUpRight size={14} /> : <Search size={14} />}
      </a>
    </div>
  );
}

export function Discography() {
  return (
    <section className="page-content catalog" aria-label="Big Suave singles">
      <div className="catalog-top">
        <p className="eyebrow">Stream Big Suave</p>
        <Services item={{ ...artist, title: artist.name }} />
      </div>
      <div className="song-grid">
        {songs.map((song) => {
          const cover = (
            <img
              width="640"
              height="640"
              src={'/images/releases/' + song.slug + '.jpg'}
              alt={song.title + ' single cover'}
            />
          );
          return (
            <article key={song.slug}>
              {song.slug === release.slug ? (
                <Link
                  href="/music/rotation"
                  aria-label="Play Rotation on this site and view release details"
                >
                  {cover}
                </Link>
              ) : (
                <a
                  href={song.spotify}
                  aria-label={'Listen to ' + song.title + ' on Spotify'}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {cover}
                </a>
              )}
              <div>
                <h2>{song.title}</h2>
                <p>
                  <span aria-label="Explicit" title="Explicit">
                    E
                  </span>{' '}
                  Single · {formatTime(song.duration)}
                </p>
                <Services item={song} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
