/** @format */
import { Outlet, useNavigate, useSearchParams, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { useMemo } from "react";
import PokedexPreviewPanel from "../pokedex/PokedexPreviewPanel";
import PokedexSearchBox from "../pokedex/PokedexSearchBox";

export default function PokedexLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isFavorites = pathname.startsWith("/favorites");
  const [params, setParams] = useSearchParams();

  const pokemonData = useSelector((state) => state.pokemon);
  const list = pokemonData.data ?? [];
  const selectedId = Number(params.get("selected") ?? 1);
  const face = params.get("face") ?? "front";
  const isBack = face === "back";

  const selectedPokemon = useMemo(() => {
    return list.find((p) => p.id === selectedId) ?? list[0];
  }, [list, selectedId]);

  const toggleFace = () => {
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("face", isBack ? "front" : "back");
      return next;
    });
  };

  const keyword = params.get("pokemon") ?? "";

  return (
    <main className="mx-auto w-full h-[calc(100vh-80px)] overflow-hidden flex">
      {/* left */}
      <aside className="flex-1 bg-[#4579c8] flex flex-col items-center justify-start py-10">
        <PokedexPreviewPanel pokemon={selectedPokemon} isBack={isBack} onToggleFace={toggleFace} />

        {!isFavorites && (
          <PokedexSearchBox
            value={keyword}
            onChange={(nextValue) => {
              navigate(`/search?pokemon=${encodeURIComponent(nextValue)}&selected=${selectedId}&face=front`, {
                replace: true,
              });
            }}
          />
        )}
      </aside>

      {/* right */}
      <section className="flex-1 bg-[#4579c8] overflow-y-auto">
        <Outlet />
      </section>
    </main>
  );
}
