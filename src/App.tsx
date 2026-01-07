import { PokemonSearch } from './components/PokemonSearch';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>Pokemon Search</h1>
        <p>Search for any Pokemon using the PokeAPI</p>
      </header>
      <main>
        <PokemonSearch />
      </main>
    </div>
  );
}

export default App;
