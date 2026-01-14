/** @format */

import { createAsyncThunk } from "@reduxjs/toolkit";
import { getTypeMeta } from "../../data/types";

export const fetchMultiplePokemonById = createAsyncThunk(
  "pokemon/fetchMultiplePokemonById",
  async (maxPokemonId) => {
    const numberArray = Array.from(
      {
        length: maxPokemonId,
      },
      (_, i) => i + 1
    );
    const fetchAPI = async (pokemonId) => {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${pokemonId}/`);
      const data = await response.json();

      const pokemonRes = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}/`);
      const pokemon = await pokemonRes.json();

      const types = pokemon.types.map((t) => {
        const en = t.type.name;
        const meta = getTypeMeta(en);
        return { en, ko: meta.ko, badge: meta.badge, slot: t.slot };
      });

      const pokemonData = {
        id: pokemonId,
        types,
        name: data.names.find((el) => el.language.name === "ko")?.name ?? data.name,
        genera: data.genera.find((el) => el.language.name === "ko")?.genus ?? "",
        weight: pokemon.weight,
        height: pokemon.height,
        description: data.flavor_text_entries.find((el) => el.language.name === "ko").flavor_text,
        front: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`,
        back: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/${pokemonId}.png`,
        action: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${pokemonId}.gif`,
        back_action: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/back/${pokemonId}.gif`,
      };
      return pokemonData;
    };
    return await Promise.all(numberArray.map((id) => fetchAPI(id)));
  }
);
