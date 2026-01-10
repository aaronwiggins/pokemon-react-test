import { PokemonSearchAdvanced } from '@/components/PokemonSearchAdvanced';

export default function Home() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Pokemon Search</h1>
        <p>Search for any Pokemon using the PokeAPI</p>
      </header>
      <main>
        <PokemonSearchAdvanced />
      </main>
    </div>
  );
}
