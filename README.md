# Big Suave
Official artist website. Next.js, React, and TypeScript.

Use Node.js 22 or 24. Install with `npm ci` and run locally with `npm run dev`. To check production, run `npm run build` and then `npm start`.

The public directory includes the website media. The separate 15-second vertical promo is in `extras/Big-Suave-Mobile-Promo.mp4`. The portrait hero and promo retain the complete desktop picture across the screen, with softened edges above and below.

Based on the Sites revision 5752c06cde68b6fecd9625785e157b62d0b90a5c and its Vercel port. The build uses local media and requires no external media download.

Three larger MP4s are stored in numbered pieces under `media-parts/` to fit the upload limit. Both `npm run dev` and `npm run build` automatically reassemble them and check their SHA-256 hashes. You can also run `node restore-media.mjs` separately. Keep the parts and checksum together when updating a film.

After adding or replacing a photo in `public/images/session`, run `node resize-images.mjs` to create its smaller versions.
