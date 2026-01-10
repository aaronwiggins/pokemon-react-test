import type { Pokemon, PokemonListResponse } from '@/types/pokemon';
import pokemonListMock from '@/mockData/pokemonList.json';
import { getPokemonByName, getAllPokemonNames } from '@/lib/pokemonLoader';

// Set to true to use mock data, false to use real API
const USE_MOCK_DATA = true;

const API_BASE_URL = 'https://pokeapi.co/api/v2';

/**
 * Dynamically loads mock data for a Pokemon by name
 * Automatically loads from all JSON files in mockData directory
 */
async function loadMockPokemon(name: string): Promise<Pokemon> {
  const pokemon = await getPokemonByName(name);
  
  if (pokemon) {
    return pokemon;
  }
  
  // If not found, list available Pokemon for better error message
  const availablePokemon = await getAllPokemonNames();
  const availableList = availablePokemon.join(', ');
  throw new Error(
    `Pokemon "${name}" not found in mock data. Available Pokemon: ${availableList}`
  );
}

/**
 * Fetch Pokemon data by name
 */
export async function fetchPokemon(name: string): Promise<Pokemon> {
  if (USE_MOCK_DATA) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return loadMockPokemon(name);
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
