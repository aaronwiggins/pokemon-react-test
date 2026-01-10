import { NextResponse } from 'next/server';
import { getAllPokemonArray } from '@/lib/pokemonLoader';

export async function GET() {
  try {
    const allPokemon = await getAllPokemonArray();
    
    // Return simplified list for performance
    const list = allPokemon.map(pokemon => ({
      id: pokemon.id,
      name: pokemon.name,
      types: pokemon.types.map(t => t.type.name),
      sprites: {
        front_default: pokemon.sprites.other?.showdown?.front_default || pokemon.sprites.front_default,
      },
    }));
    
    return NextResponse.json({
      count: list.length,
      results: list,
    });
  } catch (error) {
    console.error('List error:', error);
    return NextResponse.json(
      { error: 'Failed to list Pokemon' },
      { status: 500 }
    );
  }
}
