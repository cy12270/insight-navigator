# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Gemini API key

Create `.env.local` (don’t commit it) and set:

```bash
GEMINI_API_KEY=...
```

If you want an automatic fallback when Gemini fails, also set:

```bash
VERTEX_EXPRESS_API_KEY=...
```

You can copy the template:

```bash
cp .env.local.example .env.local
```

## Dev

Install dependencies first (so `npx` uses the local `next` binary):

```bash
npm ci
```

Then run:

```bash
npx next dev
```

If you’re running inside a restricted/sandboxed environment where Node can’t enumerate network interfaces, use:

```bash
npx next dev --hostname 127.0.0.1
```
