import type { Pokemon, PokemonListResponse } from '@/types/pokemon';
import pokemonListMock from '@/mockData/pokemonList.json';
import dittoMock from '@/mockData/ditto.json';

// Set to true to use mock data, false to use real API
const USE_MOCK_DATA = true;

const API_BASE_URL = 'https://pokeapi.co/api/v2';

/**
 * Fetch Pokemon data by name
 */
export async function fetchPokemon(name: string): Promise<Pokemon> {
  if (USE_MOCK_DATA) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // For now, only return ditto mock data
    // In a real scenario, you'd have multiple mock files
    if (name.toLowerCase() === 'ditto') {
      return dittoMock as Pokemon;
    }
    
    // Return a generic error for other Pokemon when using mocks
    throw new Error(`Pokemon "${name}" not found in mock data. Try "ditto"`);
  }
  
  const response = await fetch(`${API_BASE_URL}/pokemon/${name.toLowerCase()}`, {
    cache: 'no-store' // For Next.js, ensure fresh data
  });
  
  if (!response.ok) {
    throw new Error(`Failed to fetch Pokemon: ${response.statusText}`);
  }
  
  return response.json();
}

/**
 * Fetch list of Pokemon (for future use)
 */
export async function fetchPokemonList(): Promise<PokemonListResponse> {
  if (USE_MOCK_DATA) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return pokemonListMock as PokemonListResponse;
  }
  
  const response = await fetch(`${API_BASE_URL}/pokemon`, {
    cache: 'no-store'
  });
  
  if (!response.ok) {
    throw new Error(`Failed to fetch Pokemon list: ${response.statusText}`);
  }
  
  return response.json();
}
