# WorldAchievers website (Astro)

Static, mobile-first site. Pages: Home, Courses (+ one page per course), About, Contact, Posts (+ post view), Admin.
Only the Posts are dynamic (Firebase). Everything else is plain HTML.

## Run
```
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs ./dist
npm run preview
```

## 1. Fill in your details
- `src/config/site.js`: phone, WhatsApp number, email, address, hours, optional stats strip.
- `src/data/courses.js`: courses, durations, options.
- `astro.config.mjs`: set `site` to the real domain.

## 2. Connect Firebase (for posts and owner login)
1. Create a Firebase project, add a **Web app**, copy the config into `.env` (see `.env.example`).
2. Build > **Firestore Database**: create it.
3. Build > **Authentication** > Sign-in method: enable **Email/Password**. Then turn off public sign-up
   (Authentication > Settings > User actions) if the console offers it.
4. Authentication > Users > **Add user**. Email = `<username>@admin.worldachievers.app`
   (for username `admin`: `admin@admin.worldachievers.app`), and a strong password.
   The owner types only the username on `/admin/`.
5. Firestore > Rules: paste `firestore.rules`, set the same email in `isOwner()`, and Publish.
6. Add your live domain under Authentication > Settings > Authorized domains.
7. Open `/admin/`, sign in, tap New post.

Until Firebase keys exist, the site shows three sample posts (demo mode).

## 3. Deploy
Cloudflare Pages, Netlify or Vercel: build command `npm run build`, output `dist`.
Add the four `PUBLIC_FIREBASE_*` variables in the host's settings.

## How the animations work
- Rotating words: `src/components/RotatingWords.astro` (pure CSS, no JavaScript).
- Button press, ripple, tap buzz, mobile menu: one small script in `src/layouts/Layout.astro`.
- Page switching: Astro's `ClientRouter` plus the `::view-transition` rules in `src/styles/global.css`.
- All motion is switched off for people who set "reduce motion".
