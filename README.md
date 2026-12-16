# Pixie Chess AI Lab

A GitHub-ready TypeScript foundation for a Pixie Chess engine.

## Honest status
This is a starter project, not a finished playable bot. It catalogs the abilities supplied in chat and includes a generic alpha-beta search scaffold. It does not yet implement Pixie legal moves, ability timing/effects, or a pixiechess.xyz adapter. No 2500+ Elo rating has been measured or guaranteed.

## Run
Requires Node.js 20+.

```bash
npm install
npm run dev
npm run build
```

## GitHub Pages
Create a repository, push these files, and configure GitHub Actions to run `npm ci`, `npm run build`, then publish the `dist` folder. Vite is configured with a relative base path.

## Next work
1. Implement and test complete Pixie move generation and all ability interactions.
2. Add position serialization, promotion, special status effects, terminal rules and randomness.
3. Add a verified permitted website adapter or ship a standalone playable client.
4. Add transposition tables, quiescence search, move ordering, Web Worker time controls and benchmarks.
5. Measure strength in repeatable tournaments before claiming an Elo rating.
