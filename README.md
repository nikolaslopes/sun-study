# Sunstudy

Where the sun lands in a room.

## Scripts

```bash
npm install
npm run dev
npm run check
npm test
npm run build
```

`npm run dev` starts the local app. `npm run check` runs the typecheck, lint, Prettier, and secret scan. `npm test` runs Vitest. `npm run build` writes the static site to `out/`.

## Deploy

Publish the `out/` folder. Production is the static files from that folder.

```bash
npm run build
```

- Vercel: build command `npm run build`, output directory `out`.
- Netlify: build command `npm run build`, publish directory `out`.
- Any static host: upload the contents of `out/` so `index.html` is served at `/`.
