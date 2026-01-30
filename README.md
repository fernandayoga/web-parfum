# Yogz Parfume — Landing Page

Project: Vite + React (JavaScript) landing page for Yogz Parfume.

Main features:
- Hero, Why, Product List (Contentful), CTA, Social Proof
- Product data consumed using `contentful` SDK
- WhatsApp prefill button to `6287714066934`

Setup:
1. Copy `.env.local.example` to `.env.local` and fill real credentials.
2. npm install
3. npm run dev

Notes:
- Product fields expected from Contentful: `name`, `description`, `price`, `category`, `image`, `featured`.
- Env variables should start with `VITE_` for Vite to expose them to the client.
