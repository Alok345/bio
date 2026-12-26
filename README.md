# Bio

A personal portfolio built with Next.js and TypeScript. It includes a public profile, an admin page and Firebase-backed features.

## Run locally

Install Node.js and npm, then run:

```sh
npm install
npm run dev
```

The application uses configuration in [`src/lib/firebase.ts`](src/lib/firebase.ts). Features that connect to external services require a working project and appropriate credentials.

The source references these client-side environment variables:

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_GEMINI_API_KEY`
- `NEXT_PUBLIC_GITHUB_USERNAME`

Client-side environment variables are included in the browser bundle; do not put private service credentials in them.

The application code is in [`src/app/`](src/app/). Use `npm run build` to create a production build.
