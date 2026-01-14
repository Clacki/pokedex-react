/** @format */
import { useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import PokemonList from "../components/PokemonList";

export default function Main() {
  const pokemonData = useSelector((state) => state.pokemon);
  const list = pokemonData.data ?? [];

  const [params, setParams] = useSearchParams();
  const selectedId = Number(params.get("selected") ?? 1);

  return (
    <div className="space-y-2 p-4">
      {list.map((p) => (
        <div key={p.id}>
          <PokemonList
            p={p}
            selected={p.id === selectedId}
            onClick={() => {
              setParams((prev) => {
                const next = new URLSearchParams(prev);
                next.set("selected", String(p.id));
                next.set("face", "front"); // 앞으로보게하기
                return next;
              });
            }}
          />
        </div>
      ))}
    </div>
  );
}
