# Pokemon Search App

A React TypeScript application for searching Pokemon using the PokeAPI.

## Features

- Search for Pokemon by name
- Display Pokemon information including stats, abilities, and types
- Beautiful, modern UI with responsive design
- Mock data support for local testing

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Building

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Configuration

### Switching Between Mock and Real API

Edit `src/services/pokemonApi.ts` and change the `USE_MOCK_DATA` constant:

- `true` - Uses local mock data files
- `false` - Uses the real PokeAPI

## Mock Data

The app includes mock data files for testing:
- `src/mockData/pokemonList.json` - List of Pokemon
- `src/mockData/ditto.json` - Ditto Pokemon data

When using mock data, only "ditto" is available for testing.

## Project Structure

```
src/
  components/
    PokemonSearch.tsx    # Main search component
    PokemonSearch.css    # Component styles
  services/
    pokemonApi.ts        # API service with mock/real switching
  types/
    pokemon.ts           # TypeScript type definitions
  mockData/
    pokemonList.json     # Mock Pokemon list
    ditto.json          # Mock Ditto data
  App.tsx               # Main app component
  App.css               # App styles
  main.tsx              # Entry point
```

## Technologies

- React 18
- TypeScript
- Vite
- CSS3
