export const artist = {
  name: 'Big Suave',
  location: 'Miami, Florida',
  hometown: 'West Philadelphia',
  email: 'info@invasion-nation.com',
  bio: 'Big Suave is a recording artist from West Philadelphia, now based in Miami, known for raw energy and authentic street stories. His latest single is “Rotation,” and his next record, “Buss It,” is on the way.',
  story: [
    'Big Suave comes straight from the streets of West Philadelphia and is now based in Miami. He grew up inspired by Philly’s own Will Smith and by 50 Cent’s rise to the top, and he brings that same charisma and hustle to every track: raw energy and authentic street stories.',
    'He has promoted his single “Rotation” on some of the biggest radio stations around, including Q102 and Power 99 in Philadelphia and Power 105.1 in New York.',
    'Now he’s getting ready to release his next record, “Buss It.”',
  ],
  spotify: 'https://open.spotify.com/artist/0Hox3GWg9V1gtDrMixmmVv',
  youtubeMusic: 'https://music.youtube.com/channel/UCR9KWGjKwBHuR8-tuzZEYLA',
  instagram: 'https://www.instagram.com/bigsuavemiami/',
  youtube: 'https://www.youtube.com/@bigsuavemusic',
};
export const release = {
  title: 'Rotation',
  slug: 'rotation',
  spotify: 'https://open.spotify.com/track/6YuFtyc3woiHe3c00uKoNb',
  youtubeMusic: 'https://music.youtube.com/watch?v=G912asBPwZg',
  status: 'published',
  audio:
    'https://music.wixstatic.com/mp3/c57f79_42effa5bf73c4be8946b6efd7708422f-320.mp3',
  videoId: 'uH01xEh91bk',
  videoUploadDate: '2026-05-21T16:41:33-07:00',
  duration: 111,
  image: '/images/session/scarlet.webp',
};
export const songs = [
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
export const gallery = [
  {
    src: '/images/session/jacket.webp',
    alt: 'Big Suave wearing an orange jacket in a dim doorway',
    caption: 'Burnt orange',
    category: 'Photography',
  },
  {
    src: '/images/session/street.webp',
    alt: 'Big Suave in a leather jacket checking his phone',
    caption: 'Street style',
    category: 'Photography',
  },
  {
    src: '/images/session/microphone.webp',
    alt: 'Big Suave seated beside a broadcast microphone',
    caption: 'Behind the mic',
    category: 'Photography',
  },
  {
    src: '/images/session/lounge.webp',
    alt: 'Big Suave in white with friends gathered at the table',
    caption: 'The lounge',
    category: 'Photography',
  },
  {
    src: '/images/session/scarlet.webp',
    alt: 'Portrait of Big Suave in red against a red backdrop',
    caption: 'In red',
    category: 'Photography',
  },
  {
    src: '/images/session/halo.webp',
    alt: 'Big Suave adjusting his sunglasses in front of a ring of lights',
    caption: 'In the spotlight',
    category: 'Photography',
  },
  {
    src: '/images/session/guitars.webp',
    alt: 'Big Suave and a guest beneath a wall of guitars',
    caption: 'The red couch',
    category: 'Photography',
  },
  {
    src: '/images/session/alley.webp',
    alt: 'Big Suave in black in a narrow city alley',
    caption: 'Side street',
    category: 'Photography',
  },
  {
    src: '/images/session/after-hours.webp',
    alt: 'Big Suave in a white shirt and cap beside a table',
    caption: 'After hours',
    category: 'Photography',
  },
  {
    src: '/images/session/window.webp',
    alt: 'Big Suave wearing sunglasses by a window',
    caption: 'Window seat',
    category: 'Photography',
  },
  {
    src: '/images/session/neon.webp',
    alt: 'Big Suave seated at a microphone under red neon lights',
    caption: 'Under the lights',
    category: 'Photography',
  },
  {
    src: '/images/session/coral.webp',
    alt: 'Big Suave seated in a coral chair',
    caption: 'Portrait in coral',
    category: 'Photography',
  },
];
export const shows: {
  slug: string;
  title: string;
  date: string;
  venue: string;
  city: string;
  status: string;
  ticketUrl?: string;
}[] = [];
export function isPublic(
  item: { status: string; publishAt?: string },
  now = Date.now(),
) {
  return (
    item.status === 'published' ||
    item.status === 'sold-out' ||
    (item.status === 'scheduled' &&
      !!item.publishAt &&
      Date.parse(item.publishAt) <= now)
  );
}
export function formatTime(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}
