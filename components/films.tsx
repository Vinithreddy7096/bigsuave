'use client';
import { useRef, useState } from 'react';
import { Play, X, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import Link from './link';

const films = [
  ['thats-right', 'That’s Right', '0:58'],
  ['mic', 'At the mic', '1:38'],
  ['night-shift', 'After dark', '1:39'],
  ['lounge', 'In the lounge', '1:23'],
  ['red-room', 'Red room', '0:34'],
];
export function Films({ home = false }: { home?: boolean }) {
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  function select(i: number) {
    const n = (i + films.length) % films.length;
    const v = player.current!;
    document.querySelectorAll('audio').forEach((a) => a.pause());
    setIndex(n);
    setFailed(false);
    if (!dialog.current?.open) dialog.current!.showModal();
    v.poster = '/films/' + films[n][0] + '.webp';
    v.src = '/films/' + films[n][0] + '.mp4';
    void v.play().catch(() => {
      if (v.error) setFailed(true);
    });
  }
  return (
    <section
      className={home ? 'films home-films' : 'films'}
      aria-label="Big Suave videos"
    >
      <div className="film-heading">
        <h2>{home ? 'Videos' : 'Short films'}</h2>
        {home ? (
          <Link href="/videos">
            All videos <ArrowUpRight size={16} />
          </Link>
        ) : (
          <Link href="/videos/rotation">
            Rotation <ArrowUpRight size={16} />
          </Link>
        )}
      </div>
      <div className="film-list">
        {films.map(([slug, label, time], i) => (
          <button
            type="button"
            className="film-card"
            onClick={() => select(i)}
            key={slug}
            aria-label={'Play ' + label}
          >
            <img src={'/films/' + slug + '.webp'} loading="lazy" alt="" />
            <span className="film-length">{time}</span>
            <span className="film-name">
              <Play size={14} fill="currentColor" />
              {label}
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Big Suave videos"
        className="film-dialog"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(e) => {
          if (e.target !== player.current && e.key === 'ArrowRight')
            select(index + 1);
          if (e.target !== player.current && e.key === 'ArrowLeft')
            select(index - 1);
        }}
        onClose={() => {
          const v = player.current;
          if (v) {
            v.pause();
            v.removeAttribute('src');
            v.load();
          }
        }}
      >
        <div className="film-bar">
          <strong aria-live="polite">{films[index][1]}</strong>
          <button
            aria-label="Close video"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <video
          ref={player}
          controls
          playsInline
          preload="none"
          aria-label={films[index][1]}
        />
        {failed && (
          <a href={'/films/' + films[index][0] + '.mp4'}>Open video directly</a>
        )}
        <div className="film-bar">
          <button aria-label="Previous video" onClick={() => select(index - 1)}>
            <ChevronLeft />
          </button>
          <span>
            {index + 1} / {films.length}
          </span>
          <button aria-label="Next video" onClick={() => select(index + 1)}>
            <ChevronRight />
          </button>
        </div>
      </dialog>
    </section>
  );
}
