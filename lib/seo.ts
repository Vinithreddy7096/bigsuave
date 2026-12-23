import { artist, release, songs } from './content';

export const siteUrl = 'https://big-suave.vercel.app';
export const homeTitle = 'Big Suave | Official Website';
export const homeDescription =
  'Official website of Big Suave, a recording artist from West Philadelphia now based in Miami. Listen to his music, watch videos and find show dates.';

const artistId = siteUrl + '/#artist';

// Next.js replaces the parent's openGraph object, so every page builds a full one.
export function openGraph(
  path: string,
  title: string,
  description: string,
  image = {
    url: '/Big-Suave-desktop.webp',
    width: 1280,
    height: 720,
    alt: 'Big Suave',
  },
) {
  return {
    title,
    description,
    url: path,
    siteName: artist.name,
    locale: 'en_US',
    type: 'website' as const,
    images: [image],
  };
}

export const artistSchema = {
  '@context': 'https://schema.org',
  '@type': 'MusicGroup',
  '@id': artistId,
  name: artist.name,
  url: siteUrl,
  description: artist.bio,
  image: siteUrl + '/big-suave-press.jpg',
  sameAs: [
    artist.instagram,
    artist.youtube,
    artist.spotify,
    artist.youtubeMusic,
  ],
};

function recording(song: (typeof songs)[number]) {
  return {
    '@type': 'MusicRecording',
    name: song.title,
    byArtist: { '@id': artistId, '@type': 'MusicGroup', name: artist.name },
    duration: `PT${Math.floor(song.duration / 60)}M${song.duration % 60}S`,
    image: `${siteUrl}/images/releases/${song.slug}.jpg`,
    ...(song.slug === release.slug && { url: siteUrl + '/music/rotation' }),
    sameAs: [song.spotify, song.youtubeMusic].filter(Boolean),
  };
}

export const pageSchema: Record<string, object> = {
  music: {
    '@context': 'https://schema.org',
    '@graph': songs.map(recording),
  },
  'music/rotation': {
    '@context': 'https://schema.org',
    ...recording(release),
  },
  'videos/rotation': {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: 'Big Suave - Rotation (Official Video)',
    description: 'Official music video for “Rotation” by Big Suave.',
    thumbnailUrl: `https://i.ytimg.com/vi/${release.videoId}/maxresdefault.jpg`,
    uploadDate: release.videoUploadDate,
    duration: 'PT1M51S',
    embedUrl: `https://www.youtube.com/embed/${release.videoId}`,
  },
};
