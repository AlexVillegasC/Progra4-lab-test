

import { useState } from "react";

export default function BuscarPokemon() {


 // 1. Declaramos estados
  const [nombre, setNombre] = useState("");
  const [pokemon, setPokemon] = useState(null);

  // 2. Fetch de pokemon (busqueda por nombre)
  const buscarPokemon = async () => {
    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${nombre.toLowerCase()}`
      );
      const data = await response.json();
      setPokemon(data);
    } catch (error) {
      console.error("Error al buscar Pokémon:", error);
      setPokemon(null);
    }
  };

  // 3. Renderizamos el componente
  return (
    <div>
      <h1>Buscar Pokémon</h1>
      <input
        type="text"
        placeholder="Escribe un Pokémon"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <button onClick={buscarPokemon}>Buscar</button>

      {pokemon && (
        <div>
          <h2>{pokemon.name}</h2>
          <img src={pokemon.sprites.front_default} alt={pokemon.name} />
          <p>Altura: {pokemon.height}</p>
          <p>Peso: {pokemon.weight}</p>
        </div>
      )}
    </div>
  );
}