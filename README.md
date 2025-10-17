# GrailedHelper

A Chrome extension that enhances your shopping experience on Grailed

## Features
- **Price Sorting**: Sort listings on Grailed's fitting room page from lowest to highest price with a single click
- **Auto-Resort**: Automatically re-sorts listings when new items are loaded during scrolling
- More to come ...

## Development (TypeScript)

### Setup
1. Install dependencies:
```bash
npm install
```

### Build
Compile TypeScript to `dist/` with esbuild:
```bash
npm run build
```

Optional type-only check:
```bash
npm run typecheck
```

### Load the extension
1. Run `npm run build`.
2. Open Chrome → Extensions → Enable Developer Mode.
3. Load Unpacked → select the project root (`grailedHelper`).
4. Open the popup and click "Sort by Price" on a Grailed fitting room page.

### Notes
- Popup loads `dist/popup.js` and injects `dist/content.js` into the active tab.
- Source files are under `src/` in TypeScript.
