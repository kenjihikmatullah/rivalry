# The Greatest Rivalry

A single-page fan retrospective on Lee Chong Wei and Lin Dan, with 40 sourced matches from 2004–2018. It runs entirely in the browser: no router, server-side rendering, backend, or live data requests.

## Run locally

```sh
npm ci
npm start
```

Open [localhost:4200](http://localhost:4200/).

```sh
npm test -- --watch=false
npm run build -- --configuration production
```

The static production files are in `dist/across-the-net/browser/`.

## How the Angular pieces fit

- `src/app/app.ts` injects `MatchData`, derives the overall record, and holds the selected match in a signal.
- The archive keeps its filters in a signal and computes the visible matches. Filtering never changes the overall record.
- Featured cards and archive rows open the same match dialog.

## Update a match

Edit the entry in [`src/app/rivalry/matches.data.ts`](src/app/rivalry/matches.data.ts), cite the evidence, and rerun the tests. Scores are ordered `[Lee, Lin]`; keep the partial last game for a match that ended in retirement. Leave an unverified date, venue, or duration unset rather than guessing. See the [source notes](docs/match-sources.md) for the archive’s conventions and reconciliations.

The London 2012, Rio 2016, and Birmingham 2018 entries can each take a `videoUrl` in the form `https://www.youtube.com/watch?v=VIDEO_ID`. Add one only after verifying that it points to the featured match. Without a URL, **Watch match** stays disabled.
