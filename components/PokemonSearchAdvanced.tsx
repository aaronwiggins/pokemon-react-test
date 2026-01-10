'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { PokemonSearchFilters } from '@/lib/pokemonLoader';
import './PokemonSearchAdvanced.css';

interface SearchResult {
  id: number;
  name: string;
  types: string[];
  sprites: {
    front_default: string | null;
  };
}

export function PokemonSearchAdvanced() {
  const router = useRouter();
  const [searchMode, setSearchMode] = useState<'simple' | 'advanced'>('simple');
  const [pokemonName, setPokemonName] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [showResults, setShowResults] = useState(false);
  
  // Advanced search filters
  const [filters, setFilters] = useState<PokemonSearchFilters>({
    name: '',
    type: '',
    minAttack: undefined,
    minDefense: undefined,
    minSpeed: undefined,
    minHp: undefined,
  });

  const handleSimpleSearch = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!pokemonName.trim()) {
      return;
    }

    // Navigate to the Pokemon detail page
    router.push(`/pokemon/${pokemonName.trim().toLowerCase()}`);
  };

  const handleAdvancedSearch = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    setLoading(true);
    setShowResults(false);

    try {
      const params = new URLSearchParams();
      
      if (filters.name) params.append('name', filters.name);
      if (filters.type) params.append('type', filters.type);
      if (filters.minAttack) params.append('minAttack', filters.minAttack.toString());
      if (filters.minDefense) params.append('minDefense', filters.minDefense.toString());
      if (filters.minSpeed) params.append('minSpeed', filters.minSpeed.toString());
      if (filters.minHp) params.append('minHp', filters.minHp.toString());

      const response = await fetch(`/api/pokemon/search?${params.toString()}`);
      
      if (!response.ok) {
        throw new Error('Search failed');
      }

      const data = await response.json();
      setResults(data.results || []);
      setShowResults(true);
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
      setShowResults(true);
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setFilters({
      name: '',
      type: '',
      minAttack: undefined,
      minDefense: undefined,
      minSpeed: undefined,
      minHp: undefined,
    });
    setResults([]);
    setShowResults(false);
  };

  return (
    <div className="pokemon-search-advanced">
      <div className="search-mode-toggle">
        <button
          className={searchMode === 'simple' ? 'active' : ''}
          onClick={() => {
            setSearchMode('simple');
            setResults([]);
            setShowResults(false);
          }}
        >
          Simple Search
        </button>
        <button
          className={searchMode === 'advanced' ? 'active' : ''}
          onClick={() => {
            setSearchMode('advanced');
            setResults([]);
            setShowResults(false);
          }}
        >
          Advanced Search
        </button>
      </div>

      {searchMode === 'simple' ? (
        <form onSubmit={handleSimpleSearch} className="search-form">
          <input
            type="text"
            value={pokemonName}
            onChange={(e) => setPokemonName(e.target.value)}
            placeholder="Enter Pokemon name (e.g., charmander)"
            className="search-input"
            disabled={loading}
          />
          <button type="submit" disabled={loading || !pokemonName.trim()} className="search-button">
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>
      ) : (
        <div className="advanced-search">
          <form onSubmit={handleAdvancedSearch} className="advanced-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  type="text"
                  value={filters.name || ''}
                  onChange={(e) => setFilters({ ...filters, name: e.target.value })}
                  placeholder="Search by name..."
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="type">Type</label>
                <select
                  id="type"
                  value={filters.type || ''}
                  onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                  className="form-input"
                >
                  <option value="">All Types</option>
                  <option value="normal">Normal</option>
                  <option value="fire">Fire</option>
                  <option value="water">Water</option>
                  <option value="electric">Electric</option>
                  <option value="grass">Grass</option>
                  <option value="ice">Ice</option>
                  <option value="fighting">Fighting</option>
                  <option value="poison">Poison</option>
                  <option value="ground">Ground</option>
                  <option value="flying">Flying</option>
                  <option value="psychic">Psychic</option>
                  <option value="bug">Bug</option>
                  <option value="rock">Rock</option>
                  <option value="ghost">Ghost</option>
                  <option value="dragon">Dragon</option>
                  <option value="dark">Dark</option>
                  <option value="steel">Steel</option>
                  <option value="fairy">Fairy</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="minAttack">Min Attack</label>
                <input
                  id="minAttack"
                  type="number"
                  value={filters.minAttack || ''}
                  onChange={(e) => setFilters({ 
                    ...filters, 
                    minAttack: e.target.value ? parseInt(e.target.value) : undefined 
                  })}
                  placeholder="0"
                  className="form-input"
                  min="0"
                  max="255"
                />
              </div>

              <div className="form-group">
                <label htmlFor="minDefense">Min Defense</label>
                <input
                  id="minDefense"
                  type="number"
                  value={filters.minDefense || ''}
                  onChange={(e) => setFilters({ 
                    ...filters, 
                    minDefense: e.target.value ? parseInt(e.target.value) : undefined 
                  })}
                  placeholder="0"
                  className="form-input"
                  min="0"
                  max="255"
                />
              </div>

              <div className="form-group">
                <label htmlFor="minSpeed">Min Speed</label>
                <input
                  id="minSpeed"
                  type="number"
                  value={filters.minSpeed || ''}
                  onChange={(e) => setFilters({ 
                    ...filters, 
                    minSpeed: e.target.value ? parseInt(e.target.value) : undefined 
                  })}
                  placeholder="0"
                  className="form-input"
                  min="0"
                  max="255"
                />
              </div>

              <div className="form-group">
                <label htmlFor="minHp">Min HP</label>
                <input
                  id="minHp"
                  type="number"
                  value={filters.minHp || ''}
                  onChange={(e) => setFilters({ 
                    ...filters, 
                    minHp: e.target.value ? parseInt(e.target.value) : undefined 
                  })}
                  placeholder="0"
                  className="form-input"
                  min="0"
                  max="255"
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" disabled={loading} className="search-button">
                {loading ? 'Searching...' : 'Search'}
              </button>
              <button 
                type="button" 
                onClick={clearFilters} 
                className="clear-button"
              >
                Clear
              </button>
            </div>
          </form>

          {showResults && (
            <div className="search-results">
              <h3 className="results-header">
                Found {results.length} Pokemon{results.length !== 1 ? 's' : ''}
              </h3>
              
              {results.length === 0 ? (
                <p className="no-results">No Pokemon found matching your criteria.</p>
              ) : (
                <div className="results-grid">
                  {results.map((pokemon) => (
                    <Link
                      key={pokemon.id}
                      href={`/pokemon/${pokemon.name}`}
                      className="pokemon-result-card"
                    >
                      {pokemon.sprites.front_default && (
                        <img
                          src={pokemon.sprites.front_default}
                          alt={pokemon.name}
                          className="result-sprite"
                        />
                      )}
                      <div className="result-info">
                        <h4 className="result-name">{pokemon.name}</h4>
                        <div className="result-types">
                          {pokemon.types.map((type) => (
                            <span key={type} className="result-type-badge">
                              {type}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
