/** @format */
import { useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { selectFavoritePokemons } from "../RTK/pokemon/selector";

import { memo } from "react";

const Tile = memo(function Tile({ src, alt, selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "relative aspect-square w-full",
        "rounded-md border border-black/20",
        "shadow-[0_2px_0_rgba(0,0,0,0.25)]",
        "transition",
        selected ? "ring-2 ring-[#f4dc6c]" : "hover:brightness-[1.03]",
        "bg-[#78d46a]",
      ].join(" ")}
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        className={[
          "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
          "h-[72%] w-[72%] object-contain",
          "image-rendering-pixelated",
          "drop-shadow-[0_2px_0_rgba(0,0,0,0.35)]",
        ].join(" ")}
      />
    </button>
  );
});

export default function Favorites() {
  const favorites = useSelector(selectFavoritePokemons);
  const [params, setParams] = useSearchParams();
  const selectedId = Number(params.get("selected") ?? 0);

  if (!favorites?.length) {
    return (
      <div className="w-full h-[calc(100vh-80px)] grid place-items-center bg-[#d9d9d9]">
        <div className="rounded-xl border border-black/10 bg-white px-6 py-4 shadow-sm">
          잡은 포켓몬이 없습니다!
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-[calc(100vh-80px)] bg-[#d9d9d9] p-4">
      <div className="mx-auto w-full max-w-[1100px]">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-lg font-extrabold text-black/80">포켓몬 PC</h2>
          <div className="text-sm font-semibold text-black/60">{favorites.length}마리</div>
        </div>

        <div className="rounded-2xl border border-black/15 bg-[#efefef] p-4 shadow-[0_2px_0_rgba(0,0,0,0.12)]">
          <div className="grid grid-cols-5 gap-3 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10">
            {favorites.map((p) => (
              <Tile
                key={p.id}
                src={p.front}
                alt={p.name}
                selected={p.id === selectedId}
                onClick={() => {
                  setParams((prev) => {
                    const next = new URLSearchParams(prev);
                    next.set("selected", String(p.id));
                    return next;
                  });
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
