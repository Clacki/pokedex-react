/** @format */ import { getRegExp } from "korean-regexp";
import { useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { selectPokemonByRegExp } from "../RTK/pokemon/selector";
import PokemonList from "../components/PokemonList";

function Search() {
  const [params, setParams] = useSearchParams();
  const keyword = (params.get("pokemon") ?? "").trim();
  const selectedId = Number(params.get("selected") ?? 1);
  const reg = getRegExp(keyword);
  const pokemon = useSelector(selectPokemonByRegExp(reg));

  return (
    <div className="space-y-2 p-4">
      {pokemon.map((p) => (
        <PokemonList
          key={p.id}
          p={p}
          selected={p.id === selectedId}
          onClick={() => {
            setParams((prev) => {
              const next = new URLSearchParams(prev);
              next.set("selected", String(p.id));
              if (keyword) next.set("pokemon", keyword);
              else next.delete("pokemon");
              return next;
            });
          }}
        />
      ))}
    </div>
  );
}
export default Search;
