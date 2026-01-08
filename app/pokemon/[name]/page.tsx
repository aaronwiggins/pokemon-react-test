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
