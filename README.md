# Dicol Lead
Angular 20.3 standalone application foundation.

## Requirements
Node.js 22.12.x within Node 22 and npm 10+.

## Setup and quality
```bash
npm ci
npm start
npm run quality
```

`core` contains API/configuration/interceptors; `layout` contains the responsive shell; `shared` contains reusable UI states; `features` contains lazy-loaded business features.

Development API: `https://localhost:7001/api`. Replace the production placeholder in `environment.production.ts` before deployment. Never commit secrets to Angular environment files.
