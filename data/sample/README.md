# Sample data

Fictional stand-ins for the files in `data/` that are built from the HackPrinceton
sponsor kits (CoStar listings and market data, Matterport interior scans). They have
the same shape as the real files, but every listing, address and number is invented.

`scripts/prepare-data.mjs` copies them into `data/` automatically before `npm run dev`
or `npm run build` when the real files are missing. To use real data, get the kits and run:

```bash
npm run costar      # data/listings.json + data/market.json
npm run scan        # data/interiors.json + data/interiors.lite.json + public/scans/
npm run exteriors   # data/exteriors.json
```
