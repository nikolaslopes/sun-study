# SunStudy

SunStudy demonstrates the sun's path within a room. It operates completely client-side, requiring no server component. Select a Brazilian metropolis, a side with a window, and a location on the floor. The layout illustrates the sun's illumination for the specified day and time, while the yearly band indicates the total duration of direct sunlight hitting that area. The room perspective renders the same hour in three dimensions.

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
