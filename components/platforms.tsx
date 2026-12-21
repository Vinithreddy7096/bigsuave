import { artist } from '@/lib/content';

const platforms = [
  ['instagram', 'Instagram', 'Follow Big Suave on Instagram'],
  ['youtube', 'YouTube', 'Watch Big Suave on YouTube'],
  ['spotify', 'Spotify', 'Listen to Big Suave on Spotify'],
] as const;
export function Brand({
  name,
}: {
  name: (typeof platforms)[number][0] | 'youtubeMusic';
}) {
  return (
    <span
      aria-hidden="true"
      className={'brand-mark ' + name}
      style={{
        maskImage: 'url(/brands/' + name + '.svg)',
        WebkitMaskImage: 'url(/brands/' + name + '.svg)',
      }}
    />
  );
}
export function Platforms({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? 'platforms compact' : 'platforms'}>
      {platforms.map(([key, label, title]) => (
        <a
          key={key}
          aria-label={title}
          title={title}
          href={artist[key]}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Brand name={key} />
          {!compact && label}
        </a>
      ))}
    </div>
  );
}
