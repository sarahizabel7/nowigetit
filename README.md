# NowIGetIt

**Finally, it clicked.**

NowIGetIt turns confusing programming concepts into vivid, memorable analogies. Type in "closures" and get back three completely different ways to think about it — from cooking to architecture to music — plus a code snippet that ties it all together.

## Tech Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS v3** with custom brand tokens
- **Framer Motion** for animations
- **Anthropic SDK** for analogy generation
- **react-syntax-highlighter** (PrismLight) for code display
- **react-hot-toast** for notifications

## Getting Started

### Prerequisites

- Node.js 22+
- pnpm

### Setup

```bash
# Clone and install
git clone <your-repo-url>
cd nowigettit
pnpm install

# Configure environment
cp .env.local.example .env.local
# Edit .env.local and add your API key

# Run development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to start explaining.

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `ANTHROPIC_API_KEY` | Yes | Your API key from [console.anthropic.com](https://console.anthropic.com) |
| `NEXT_PUBLIC_BASE_URL` | No | Production URL for OG images and share links (defaults to `http://localhost:3000`) |

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyour-username%2Fnowigettit&env=ANTHROPIC_API_KEY,NEXT_PUBLIC_BASE_URL&envDescription=API%20key%20and%20production%20URL&project-name=nowigettit)

After clicking the deploy button:

1. Set `ANTHROPIC_API_KEY` to your API key
2. Set `NEXT_PUBLIC_BASE_URL` to your Vercel deployment URL (e.g. `https://nowigettit.vercel.app`)

## Project Structure

```
src/
  app/
    page.tsx              # Homepage (client component)
    layout.tsx            # Root layout with fonts
    robots.ts             # SEO robots.txt
    sitemap.ts            # SEO sitemap
    api/
      explain/route.ts    # POST — generate analogies
      share/route.ts      # POST — create shareable link
    share/[slug]/
      page.tsx            # Shared analogy page (server component)
  components/
    Hero.tsx              # Landing section with animated blobs
    ConceptForm.tsx       # Input form with suggestion chips
    AnalogyGrid.tsx       # Results grid with regenerate/share
    AnalogyCard.tsx       # Individual analogy card
    CodeSnippet.tsx       # Syntax-highlighted code block
    ShareButton.tsx       # Copy share link button
    LoadingState.tsx      # Skeleton loading + error state
  hooks/
    useAnalogy.ts         # Core generation hook with caching
  lib/
    claude.ts             # LLM integration wrapper
    share.ts              # Share persistence (file-based)
    types.ts              # TypeScript interfaces
    utils.ts              # Tailwind merge helper
```

## License

MIT

---

Built by Matheus Gentil
