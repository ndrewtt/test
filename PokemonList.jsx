function PokemonList({ pokemon }) {
    return (
        <div id="pokemonContainer">
            {pokemon.map((p) => (
                <div className="pokemonCard" key={p.id}>
                    <img src={p.sprites.front_default} alt={p.name} />
                    <h3>{p.name}</h3>
                    <p>#{p.id}</p>
                    <p>{p.types.map(t => t.type.name).join(", ")}</p>
                </div>
            ))}
        </div>
    );
}

export default PokemonList;