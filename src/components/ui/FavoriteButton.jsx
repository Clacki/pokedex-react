/** @format */

import { useSelector, useDispatch } from "react-redux";
import { HeartIcon as HeartSolid } from "@heroicons/react/24/solid";
import { HeartIcon as HeartOutline } from "@heroicons/react/24/outline";
import { favoriteSlice } from "../../RTK/pokemon/pokemonSlice";

export default function FavoriteButton({ pokemonId }) {
  const dispatch = useDispatch();
  const isFavorite = useSelector((state) => state.favorite.some((item) => item === pokemonId));

  const Icon = isFavorite ? HeartSolid : HeartOutline;

  return (
    <button
      type="button"
      onClick={() => {
        dispatch(
          isFavorite
            ? favoriteSlice.actions.removeFromFavorite({ pokemonId })
            : favoriteSlice.actions.addToFavorite({ pokemonId })
        );
      }}
    >
      <Icon className="h-10 w-10 text-[#ff4b4b]" />
    </button>
  );
}
