/** @format */

import { configureStore } from "@reduxjs/toolkit";
import { favoriteSlice, pokemonSlice } from "./pokemon/pokemonSlice";

export const store = configureStore({
  reducer: {
    pokemon: pokemonSlice.reducer,
    favorite: favoriteSlice.reducer,
  },
});
