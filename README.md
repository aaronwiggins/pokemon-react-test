# Pokemon Search App

A Next.js TypeScript application for searching Pokemon using the PokeAPI.

## Features

- 🔍 Search for Pokemon by name
- 📱 Beautiful, modern UI with responsive design
- 🚀 Server-side rendering with Next.js
- 🎯 Dynamic routing for individual Pokemon pages (e.g., `/pokemon/ditto`)
- 🔗 Shareable URLs for each Pokemon
- 📦 Mock data support for local testing

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Building

```bash
npm run build
```

### Production

```bash
npm start
```

## Configuration

### Switching Between Mock and Real API

Edit `services/pokemonApi.ts` and change the `USE_MOCK_DATA` constant:

- `true` - Uses local mock data files
- `false` - Uses the real PokeAPI

## Mock Data

The app includes mock data files for testing:
- `mockData/pokemonList.json` - List of Pokemon
- `mockData/ditto.json` - Ditto Pokemon data

When using mock data, only "ditto" is available for testing.

## Routes

- `/` - Home page with search functionality
- `/pokemon/[name]` - Individual Pokemon detail page (e.g., `/pokemon/ditto`)

## Project Structure

```
app/
  pokemon/
    [name]/
      page.tsx          # Dynamic Pokemon detail page
  layout.tsx            # Root layout
  page.tsx              # Home page
  globals.css           # Global styles
  not-found.tsx         # 404 page
components/
  PokemonSearch.tsx     # Search component (client-side)
  PokemonSearch.css
  PokemonCard.tsx       # Pokemon display component
  PokemonCard.css
services/
  pokemonApi.ts         # API service with mock/real switching
types/
  pokemon.ts            # TypeScript type definitions
mockData/
  pokemonList.json      # Mock Pokemon list
  ditto.json            # Mock Ditto data
```

## Technologies

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **CSS3** - Styling

## Next.js Features Used

- **App Router** - Modern file-based routing
- **Dynamic Routes** - `[name]` for Pokemon pages
- **Server Components** - Server-side rendering for Pokemon pages
- **Client Components** - Interactive search form
- **Metadata** - SEO-friendly meta tags
- **404 Handling** - Custom not-found page
