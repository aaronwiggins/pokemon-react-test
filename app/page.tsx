import Link from 'next/link';
import { PokemonSearch } from '@/components/PokemonSearch';

export default function Home() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Pokemon Search</h1>
        <p>Search for any Pokemon using the PokeAPI</p>
      </header>
      <main>
        <PokemonSearch />
      </main>
    </div>
  );
}
