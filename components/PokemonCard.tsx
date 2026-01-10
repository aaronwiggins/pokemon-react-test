import type { Pokemon } from '@/types/pokemon';
import './PokemonCard.css';
import Link from 'next/link';

interface PokemonCardProps {
  pokemon: Pokemon;
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  return (
    <div className="pokemon-card">
      <div className="pokemon-header">
        <h2 className="pokemon-name">{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h2>
        <span className="pokemon-id">#{pokemon.id}</span>
      </div>

      {(() => {
        // Prefer showdown gif, fallback to regular front_default
        const imageUrl = pokemon.sprites.other?.showdown?.front_default 
          || pokemon.sprites.front_default;
        
        return imageUrl ? (
          <div className="pokemon-image">
            <img 
              src={imageUrl} 
              alt={pokemon.name}
              className="sprite"
            />
          </div>
        ) : null;
      })()}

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
  );
}
