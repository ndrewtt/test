
import { useState } from "react";

function PokemonSearch({ onSearch }) {
    const [search, setSearch] = useState("");

    return (
        <div className="searchArea">
            <button id="fetchBtn" onClick={() => onSearch(search)}>
                Fetch that Pokemon!
            </button>

            <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Enter a Pokemon's name"
            />
        </div>
    );
}

export default PokemonSearch;
