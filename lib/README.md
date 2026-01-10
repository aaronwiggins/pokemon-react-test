# Pokemon Loader Utility

A helper library to efficiently load and search Pokemon from JSON files.

## Features

✅ **Auto-loads all Pokemon** from `mockData/` directory  
✅ **In-memory caching** for fast access  
✅ **Search functions** for filtering Pokemon  
✅ **Type-safe** with TypeScript  

## Usage

### Basic Usage

```typescript
import { getPokemonByName, getAllPokemonArray } from '@/lib/pokemonLoader';

// Get a single Pokemon
const charmander = await getPokemonByName('charmander');

// Get all Pokemon as an array
const allPokemon = await getAllPokemonArray();

// Get all Pokemon names
const names = await getAllPokemonNames();
```

### Search Functions

```typescript
import { 
  searchPokemonByName,
  filterPokemonByType,
  filterPokemonByStat,
  searchPokemon
} from '@/lib/pokemonLoader';

// Search by name (partial match)
const results = await searchPokemonByName('char');
// Returns: ['charmander', 'charizard', etc.]

// Filter by type
const fireTypes = await filterPokemonByType('fire');
// Returns: All Fire-type Pokemon

// Filter by stat
const strongAttack = await filterPokemonByStat('attack', 100);
// Returns: All Pokemon with attack >= 100

// Advanced search with multiple filters
const results = await searchPokemon({
  type: 'fire',
  minAttack: 80,
  minSpeed: 60,
  name: 'char'
});
```

## API Routes

### Search Pokemon
```
GET /api/pokemon/search?name=char&type=fire&minAttack=80
```

**Query Parameters:**
- `name` - Search by name (partial match)
- `type` - Filter by type
- `minAttack` - Minimum attack stat
- `minDefense` - Minimum defense stat
- `minSpeed` - Minimum speed stat
- `minHp` - Minimum HP stat
- `minWeight` - Minimum weight
- `maxWeight` - Maximum weight

**Example:**
```bash
curl "http://localhost:3000/api/pokemon/search?type=fire&minAttack=80"
```

### List All Pokemon
```
GET /api/pokemon/list
```

Returns a simplified list of all Pokemon (name, id, types, sprite).

## Examples

### Example 1: Find all Fire-type Pokemon
```typescript
const fireTypes = await filterPokemonByType('fire');
console.log(fireTypes.map(p => p.name));
// ['charmander', 'charizard', ...]
```

### Example 2: Find Pokemon with high attack
```typescript
const strong = await filterPokemonByStat('attack', 100);
console.log(strong.map(p => ({
  name: p.name,
  attack: p.stats.find(s => s.stat.name === 'attack')?.base_stat
})));
```

### Example 3: Complex search
```typescript
const results = await searchPokemon({
  type: 'water',
  minAttack: 70,
  minSpeed: 50,
  maxWeight: 100
});
```

## Performance

- **First load**: Loads all JSON files from disk (~100-200ms)
- **Subsequent calls**: Uses in-memory cache (< 1ms)
- **Cache**: Persists until server restart or `clearPokemonCache()` is called

## Adding New Pokemon

Just add a new JSON file to the `mockData/` directory:
```bash
cp mockData/charmander.json mockData/pikachu.json
# Edit pikachu.json with Pikachu data
```

The loader will automatically detect and load it!
