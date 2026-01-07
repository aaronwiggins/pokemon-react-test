import { useState, FormEvent } from 'react';
import { fetchPokemon } from '../services/pokemonApi';
import type { Pokemon } from '../types/pokemon';
import './PokemonSearch.css';

export function PokemonSearch() {
  const [pokemonName, setPokemonName] = useState('');
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!pokemonName.trim()) {
      return;
    }

    setLoading(true);
    setError(null);
    setPokemon(null);

    try {
      const data = await fetchPokemon(pokemonName.trim());
      setPokemon(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch Pokemon');
    } finally {
      setLoading(false);
    }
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

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {pokemon && (
        <div className="pokemon-card">
          <div className="pokemon-header">
            <h2 className="pokemon-name">{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h2>
            <span className="pokemon-id">#{pokemon.id}</span>
          </div>

          {pokemon.sprites.front_default && (
            <div className="pokemon-image">
              <img 
                src={pokemon.sprites.front_default} 
                alt={pokemon.name}
                className="sprite"
              />
            </div>
          )}

          <div className="pokemon-info">
            <div className="info-section">
              <h3>Basic Info</h3>
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Height:</span>
                  <span className="info-value">{pokemon.height / 10}m</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Weight:</span>
                  <span className="info-value">{pokemon.weight / 10}kg</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Base Experience:</span>
                  <span className="info-value">{pokemon.base_experience}</span>
                </div>
              </div>
            </div>

            <div className="info-section">
              <h3>Types</h3>
              <div className="types-list">
                {pokemon.types.map((type) => (
                  <span key={type.slot} className="type-badge">
                    {type.type.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="info-section">
              <h3>Abilities</h3>
              <div className="abilities-list">
                {pokemon.abilities.map((ability, index) => (
                  <div key={index} className="ability-item">
                    <span className="ability-name">{ability.ability.name}</span>
                    {ability.is_hidden && <span className="hidden-badge">Hidden</span>}
                  </div>
                ))}
              </div>
            </div>

            <div className="info-section">
              <h3>Base Stats</h3>
              <div className="stats-list">
                {pokemon.stats.map((stat) => (
                  <div key={stat.stat.name} className="stat-item">
                    <span className="stat-name">{stat.stat.name.replace('-', ' ')}</span>
                    <div className="stat-bar-container">
                      <div 
                        className="stat-bar" 
                        style={{ width: `${(stat.base_stat / 255) * 100}%` }}
                      >
                        <span className="stat-value">{stat.base_stat}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
