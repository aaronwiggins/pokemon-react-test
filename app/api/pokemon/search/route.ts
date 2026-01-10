import { NextResponse } from 'next/server';
import { searchPokemon, type PokemonSearchFilters } from '@/lib/pokemonLoader';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Build search filters from query parameters
    const filters: PokemonSearchFilters = {};
    
    if (searchParams.has('name')) {
      filters.name = searchParams.get('name') || undefined;
    }
    
    if (searchParams.has('type')) {
      filters.type = searchParams.get('type') || undefined;
    }
    
    if (searchParams.has('minAttack')) {
      filters.minAttack = parseInt(searchParams.get('minAttack') || '0');
    }
    
    if (searchParams.has('minDefense')) {
      filters.minDefense = parseInt(searchParams.get('minDefense') || '0');
    }
    
    if (searchParams.has('minSpeed')) {
      filters.minSpeed = parseInt(searchParams.get('minSpeed') || '0');
    }
    
    if (searchParams.has('minHp')) {
      filters.minHp = parseInt(searchParams.get('minHp') || '0');
    }
    
    if (searchParams.has('minWeight')) {
      filters.minWeight = parseInt(searchParams.get('minWeight') || '0');
    }
    
    if (searchParams.has('maxWeight')) {
      filters.maxWeight = parseInt(searchParams.get('maxWeight') || '0');
    }
    
    // Perform search
    const results = await searchPokemon(filters);
    
    return NextResponse.json({
      count: results.length,
      results: results.map(p => ({
        id: p.id,
        name: p.name,
        types: p.types.map(t => t.type.name),
        sprites: {
          front_default: p.sprites.other?.showdown?.front_default || p.sprites.front_default,
        },
      })),
    });
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json(
      { error: 'Failed to search Pokemon' },
      { status: 500 }
    );
  }
}
