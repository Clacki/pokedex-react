/** @format */

const POKE_API = "https://pokeapi.co/api/v2";

async function fetchJSON(url) {
  try {
    const res = await fetch(url);
    return await res.json();
  } catch (err) {
    throw new Error(`요청 실패: ${err.message}`);
  }
}

export async function fetchPokemonById(id) {
  const [pokemon, species] = await Promise.all([
    fetchJSON(`${POKE_API}/pokemon/${id}`),
    fetchJSON(`${POKE_API}/pokemon-species/${id}`),
  ]);

  return {
    id,
    name: pokemon.name,
    imageFront: pokemon.sprites?.front_default || "",
    imageBack: pokemon.sprites?.back_default || "",
    description: species,
    types: pokemon.types?.map((t) => t.type.name) || [],
    height: pokemon.height,
    weight: pokemon.weight,
  };
}

export async function fetchGen4Only() {
  const startId = 387;
  const EndId = 493;

  const ids = Array.from({ length: EndId - startId + 1 }, (_, i) => startId + i);

  const results = await Promise.all(ids.map((id) => fetchPokemonById(id)));
  return results;
}
