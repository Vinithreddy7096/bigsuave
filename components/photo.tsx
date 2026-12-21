import type { ComponentProps } from 'react';

// Session photos are 1440px wide unless listed here.
const widths: Record<string, number> = { guitars: 1620, lounge: 1800 };

// Smaller versions are created by resize-images.mjs.
export function Photo({
  name,
  sizes,
  alt,
  ...props
}: Omit<ComponentProps<'img'>, 'src' | 'srcSet'> & {
  name: string;
  sizes: string;
  alt: string;
}) {
  const base = '/images/session/' + name;
  return (
    <img
      {...props}
      sizes={sizes}
      srcSet={`${base}-640.webp 640w, ${base}-1080.webp 1080w, ${base}.webp ${widths[name] ?? 1440}w`}
      src={base + '.webp'}
      alt={alt}
    />
  );
}
