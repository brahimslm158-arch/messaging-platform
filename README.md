# Aura Chat

A modern, real-time messaging platform built with **Next.js**, **Firebase**, **Cloudflare Workers**, and **Tailwind CSS**. The UI is inspired by premium chat applications and supports dark/light themes, responsive layouts, and instant message delivery.

## Features

- Real-time messaging with Firebase Firestore
- Anonymous authentication (no email required)
- Glassmorphism UI with dark and light themes
- Mobile-responsive sidebar and chat layout
- Cloudflare Worker integration template for edge extensions
- Ready to deploy on Vercel

## Getting Started

1. Copy `.env.example` to `.env.local` and fill in your Firebase config:
   ```bash
   cp .env.example .env.local
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Firebase Setup

- Go to the [Firebase Console](https://console.firebase.google.com/).
- Create a project and enable **Firestore Database** and **Authentication** (Anonymous sign-in).
- Copy the Web SDK configuration into `.env.local`.
- Update Firestore rules to allow authenticated users to read/write messages:
  ```
  rules_version = '2';
  service cloud.firestore {
    match /databases/{database}/documents {
      match /rooms/{roomId}/messages/{messageId} {
        allow read, write: if request.auth != null;
      }
    }
  }
  ```

## Cloudflare Worker

A starter Worker is included in `cloudflare-worker/`. It can be extended for push notifications, message validation, or edge caching.

```bash
cd cloudflare-worker
npm install
npx wrangler deploy
```

Set the deployed Worker URL in `.env.local` as `NEXT_PUBLIC_CLOUDFLARE_WORKER_URL`.

## Deploy on Vercel

```bash
npx vercel --prod
```

Or connect the GitHub repository to Vercel and set the environment variables in the project dashboard.

## Project Structure

```
messaging-platform/
├── cloudflare-worker/   # Cloudflare Workers backend
├── public/              # Static assets
├── src/
│   ├── app/             # Next.js app router
│   ├── components/      # React components
│   ├── hooks/           # Custom hooks
│   └── lib/             # Firebase & utilities
├── .env.example         # Environment variables template
├── next.config.ts
├── package.json
└── README.md
```

## License

MIT
