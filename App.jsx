import { useState, useEffect } from "react";
import PokemonList from "./components/PokemonList";
import PokemonSearch from "./components/PokemonSearch";
import "./App.css";

async function getPokemon(offset) {
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=20&offset=${offset}`
  );

  if (!response.ok) throw new Error("Could not load Pokemon");

  const data = await response.json();

  return Promise.all(
    data.results.map(async (p) => {
      const response = await fetch(p.url);
      return response.json();
    })
  );
}

function App() {
  const [pokemon, setPokemon] = useState([]);
  const [searchResult, setSearchResult] = useState([]);
  const [offset, setOffset] = useState(0);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getPokemon(0)
      .then(setPokemon)
      .catch(() => setMessage("Could not load Pokemon :("));
  }, []);

  async function searchPokemon(name) {
    if (!name.trim()) {
        setMessage("Hey, you didn't put a pokemon in! >:(");
        setSearchResult([]);
        return;
    }

    try {
        setMessage("");
        setSearchResult([]);

        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase().trim()}`
        );

        if (!response.ok) {
            throw new Error("Pokemon not found :(");
        }

        const data = await response.json();
        setSearchResult([data]);
    } catch (error) {
        setMessage(error.message);
    }
}
  return (
    <>

      <header>
        <h1>Pokedex</h1>
      </header>

      <h2 style={{ color: "black" }}>h</h2>
        <PokemonSearch onSearch={searchPokemon} />

          <p>{message}</p>

          {searchResult.length > 0 && (
            <>
              <h2 style={{ color: "black" }}>Search Results</h2>
              <PokemonList pokemon={searchResult} />
            </>
          )}

        <h2 style={{ color: "black" }}>Pokemon Collection</h2>
        <PokemonList pokemon={pokemon} />
    </>
  );
}

export default App;