# SunStudy

SunStudy shows where the sun lands in a room. It runs entirely in the browser, with no backend. Pick a Brazilian city, a window wall, and a spot on the floor. The plan shows the sun patch for that day and hour, and the year strip shows how many hours of direct sun reach the spot. The room view shows the same hour in 3D.

![SunStudy plan, with the sun patch, furniture, controls, and the year strip](docs/studio.jpg)

## Scripts

```bash
npm install
npm run dev
npm run check
npm test
npm run build
```

`npm run dev` starts the local app. `npm run check` runs the typecheck, lint, Prettier, and secret scan. `npm test` runs Vitest. `npm run build` writes the static site to `out/`.

Arrow keys move the spot on the floor. The city, month, hour, window, spot, and language stay in the URL. The interface is available in English, Brazilian Portuguese, French, and Japanese.

## Deploy

Publish the `out/` folder. Production is the static files from that folder.

```bash
npm run build
```

- Vercel: build command `npm run build`, output directory `out`.
- Netlify: build command `npm run build`, publish directory `out`.
- Any static host: upload the contents of `out/` so `index.html` is served at `/`.
