import { notFound } from 'next/navigation';
import { fetchPokemon } from '@/services/pokemonApi';
import { PokemonCard } from '@/components/PokemonCard';
import Link from 'next/link';
import './page.css';

interface PageProps {
  params: {
    name: string;
  };
}

export default async function PokemonPage({ params }: PageProps) {
  try {
    const pokemon = await fetchPokemon(params.name);
    
    return (
      <div className="pokemon-page">
        <Link href="/" className="back-link">
          ← Back to Search
        </Link>
        <PokemonCard pokemon={pokemon} />
      </div>
    );
  } catch (error) {
    // Check if it's a mock data error with helpful message
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    // If it's a mock data error, show the helpful message
    if (errorMessage.includes('not found in mock data')) {
      return (
        <div className="pokemon-page">
          <Link href="/" className="back-link">
            ← Back to Search
          </Link>
          <div className="error-message">
            <h2>Pokemon Not Found in Mock Data</h2>
            <p>{errorMessage}</p>
          </div>
        </div>
      );
    }
    
    // Otherwise, show generic 404
    notFound();
  }
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PageProps) {
  try {
    const pokemon = await fetchPokemon(params.name);
    return {
      title: `${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)} - Pokemon Search`,
      description: `View details for ${pokemon.name} including stats, abilities, and types.`,
    };
  } catch {
    return {
      title: 'Pokemon Not Found',
    };
  }
}
