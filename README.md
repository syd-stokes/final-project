# PokeGuide

A Pokedex-style web app for browsing Pokemon, built with React, Next.js, and the public
[PokeAPI](https://pokeapi.co/). Users can browse featured Pokemon by category,
search and filter the full Pokedex, explore each of the 18 types, and open a
detail page for any Pokemon with its artwork, stats, abilities, and Pokedex entry.

## Project Type

**Front-end using React**, with [Next.js](https://nextjs.org) and bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app). All UI is built from React components. Next.js (App Router) provides routing and server-side rendering. Pages fetch live data from PokeAPI, with some data fetched on the server (server-side rendering) and some in the browser. There is no database.

All components are styled with **styled-components** (CSS-in-JS). The only
external CSS file is `app/globals.css`, used for global resets.

## Team & Component Ownership

| Component              | Owner              | File                            |
|------------------------|--------------------|---------------------------------|
| Home / Feed            | Yawavi Nougloze    | `components/HomePage.tsx`       |
| Search / Filter        | Catalina Huynh     | `components/SearchPage.tsx`     |
| Type pages             | Maria Gonzalez     | `components/TypePage.tsx`       |
| Pokemon detail page    | Sydney Stokes      | `components/DetailPage.tsx`     |

## Collaborative Work

- **Project setup:** Next.js project skeleton, styled-components configuration,
  and GitHub workflow (feature branches merged through pull requests).
- **Shared design:** consistent Pokedex-like styling across all pages: brick red
  accents (`#ab3428`), light blue backgrounds, and the Press Start 2P pixel font.
- **Shared navigation:** the nav bar was moved into its own component
  (`components/Nav.tsx`) and placed in `app/layout.tsx` so every page has it.
- **Shared data fetching:** `getPokemonSSR` in `lib/getPokemon.ts` is reused by
  the homepage, so species names load correctly everywhere.
- **Linking between pages:** every page links to the detail page using the same
  URL format: `/pokemon?name={name}`.

## Pages

| Route | Page |
|---|---|
| `/` | Homepage: browse Pokemon by ability, habitat, shape, or color |
| `/search` | Search and filter all Pokemon |
| `/type` | List of all 18 types |
| `/type/types?name={type}` | One type's details (e.g. `?name=fire`) |
| `/pokemon?name={name}` | One Pokemon's details (e.g. `?name=pikachu`) |

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
