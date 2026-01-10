import fs from 'fs/promises';
import path from 'path';
import type { Pokemon } from '@/types/pokemon';

const mockDataDir = path.join(process.cwd(), 'mockData');

// In-memory cache for loaded Pokemon
let pokemonCache: Record<string, Pokemon> | null = null;

/**
 * Load all Pokemon JSON files from the mockData directory
 * Results are cached in memory for fast subsequent access
 */
export async function loadAllPokemon(): Promise<Record<string, Pokemon>> {
  // Return cache if already loaded
  if (pokemonCache !== null) {
    return pokemonCache;
  }

  const pokemon: Record<string, Pokemon> = {};
  
  try {
    const files = await fs.readdir(mockDataDir);
    
    // Load each JSON file (except pokemonList.json)
    const loadPromises = files
      .filter(file => file.endsWith('.json') && file !== 'pokemonList.json')
      .map(async (file) => {
        const name = file.replace('.json', '').toLowerCase();
        const filePath = path.join(mockDataDir, file);
        
        try {
          const fileContent = await fs.readFile(filePath, 'utf-8');
          const data = JSON.parse(fileContent);
          pokemon[name] = data as Pokemon;
        } catch (error) {
          console.error(`Error loading ${file}:`, error);
        }
      });
    
    await Promise.all(loadPromises);
    
    // Cache the results
    pokemonCache = pokemon;
    
    return pokemon;
  } catch (error) {
    console.error('Error loading Pokemon files:', error);
    return {};
  }
}

/**
 * Get a single Pokemon by name
 */
export async function getPokemonByName(name: string): Promise<Pokemon | null> {
  const allPokemon = await loadAllPokemon();
  return allPokemon[name.toLowerCase()] || null;
}

/**
 * Get all Pokemon as an array
 */
export async function getAllPokemonArray(): Promise<Pokemon[]> {
  const allPokemon = await loadAllPokemon();
  return Object.values(allPokemon);
}

/**
 * Get all Pokemon names
 */
export async function getAllPokemonNames(): Promise<string[]> {
  const allPokemon = await loadAllPokemon();
  return Object.keys(allPokemon);
}

/**
 * Search Pokemon by name (case-insensitive partial match)
 */
export async function searchPokemonByName(query: string): Promise<Pokemon[]> {
  const allPokemon = await getAllPokemonArray();
  const lowerQuery = query.toLowerCase();
  
  return allPokemon.filter(pokemon => 
    pokemon.name.toLowerCase().includes(lowerQuery)
  );
}

/**
 * Filter Pokemon by type
 */
export async function filterPokemonByType(type: string): Promise<Pokemon[]> {
  const allPokemon = await getAllPokemonArray();
  const lowerType = type.toLowerCase();
  
  return allPokemon.filter(pokemon =>
    pokemon.types.some(t => t.type.name.toLowerCase() === lowerType)
  );
}

/**
 * Filter Pokemon by minimum stat value
 */
export async function filterPokemonByStat(
  statName: string,
  minValue: number
): Promise<Pokemon[]> {
  const allPokemon = await getAllPokemonArray();
  
  return allPokemon.filter(pokemon => {
    const stat = pokemon.stats.find(s => 
      s.stat.name.toLowerCase() === statName.toLowerCase()
    );
    return stat && stat.base_stat >= minValue;
  });
}

/**
 * Advanced search with multiple filters
 */
export interface PokemonSearchFilters {
  name?: string;
  type?: string;
  minAttack?: number;
  minDefense?: number;
  minSpeed?: number;
  minHp?: number;
  maxWeight?: number;
  minWeight?: number;
}

export async function searchPokemon(
  filters: PokemonSearchFilters
): Promise<Pokemon[]> {
  let results = await getAllPokemonArray();
  
  // Filter by name
  if (filters.name) {
    const lowerName = filters.name.toLowerCase();
    results = results.filter(p => 
      p.name.toLowerCase().includes(lowerName)
    );
  }
  
  // Filter by type
  if (filters.type) {
    const lowerType = filters.type.toLowerCase();
    results = results.filter(p =>
      p.types.some(t => t.type.name.toLowerCase() === lowerType)
    );
  }
  
  // Filter by stats
  if (filters.minAttack) {
    results = results.filter(p => {
      const attack = p.stats.find(s => s.stat.name === 'attack');
      return attack && attack.base_stat >= filters.minAttack!;
    });
  }
  
  if (filters.minDefense) {
    results = results.filter(p => {
      const defense = p.stats.find(s => s.stat.name === 'defense');
      return defense && defense.base_stat >= filters.minDefense!;
    });
  }
  
  if (filters.minSpeed) {
    results = results.filter(p => {
      const speed = p.stats.find(s => s.stat.name === 'speed');
      return speed && speed.base_stat >= filters.minSpeed!;
    });
  }
  
  if (filters.minHp) {
    results = results.filter(p => {
      const hp = p.stats.find(s => s.stat.name === 'hp');
      return hp && hp.base_stat >= filters.minHp!;
    });
  }
  
  // Filter by weight
  if (filters.minWeight !== undefined) {
    results = results.filter(p => p.weight >= filters.minWeight!);
  }
  
  if (filters.maxWeight !== undefined) {
    results = results.filter(p => p.weight <= filters.maxWeight!);
  }
  
  return results;
}

/**
 * Clear the cache (useful for development/testing)
 */
export function clearPokemonCache(): void {
  pokemonCache = null;
}

/**
 * Get Pokemon count
 */
export async function getPokemonCount(): Promise<number> {
  const allPokemon = await loadAllPokemon();
  return Object.keys(allPokemon).length;
}
