# Sri Subramanian — portfolio

Source for [sri-subramanian.vercel.app](https://sri-subramanian.vercel.app): CV, selected work, and
Astrastride Labs write-ups.

## Stack

Next.js 16, React 19, Once UI, MDX. Deployed on Vercel from `main`.

## Content

- `src/resources/content.tsx`: profile, CV, and contact links
- `src/resources/once-ui.config.ts`: routes, theme, and home page sections
- `src/app/work/projects/*.mdx`: case studies (`order` in the front matter sets the list order)
- `src/app/labs/posts/*.mdx`: Astrastride Labs posts
- `public/resume/`: the résumé PDF

## Run locally

```
npm ci
npm run dev
```

## Release check

Build and start the site, then run the gate against it. It checks for phone numbers and email
addresses, leftover template content, dead links, and linked repos with no code.

```
npm run build
npm run start -- -p 3100
node --use-system-ca scripts/verify-site.mjs http://127.0.0.1:3100
```

## Licence

Built on [Magic Portfolio](https://once-ui.com/products/magic-portfolio) by Once UI, licensed
[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) and modified here. See `NOTICE`.
