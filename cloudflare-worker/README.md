# Aura Chat — Cloudflare Worker

This directory contains a starter [Cloudflare Worker](https://workers.cloudflare.com/) that can be used to extend Aura Chat with edge-side features such as:

- Push notification relay
- Message validation / moderation
- Rate limiting
- Edge caching

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run locally:
   ```bash
   npm run dev
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

4. Copy the deployed Worker URL into the main project's `.env.local`:
   ```
   NEXT_PUBLIC_CLOUDFLARE_WORKER_URL=https://aura-chat-worker.your-subdomain.workers.dev
   ```
