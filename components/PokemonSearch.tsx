'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import './PokemonSearch.css';

export function PokemonSearch() {
  const [pokemonName, setPokemonName] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!pokemonName.trim()) {
      return;
    }

    setLoading(true);
    
    // Navigate to the Pokemon detail page
    router.push(`/pokemon/${pokemonName.trim().toLowerCase()}`);
  };

  return (
    <div className="pokemon-search">
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          value={pokemonName}
          onChange={(e) => setPokemonName(e.target.value)}
          placeholder="Enter Pokemon name (e.g., ditto)"
          className="search-input"
          disabled={loading}
        />
        <button type="submit" disabled={loading || !pokemonName.trim()} className="search-button">
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>
    </div>
  );
}
