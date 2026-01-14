/** @format */
import FavoriteButton from "../ui/FavoriteButton";

//메인 왼쪽 큰 포켓몬 뷰어
export default function PokedexPreviewPanel({ pokemon, isBack, onToggleFace }) {
  const imgSrc = isBack ? pokemon?.back_action || pokemon?.back : pokemon?.action || pokemon?.front;

  return (
    <div className="my-8 w-[500px] rounded-2xl bg-[#f4dc6c] p-[10px] shadow-[2px_2px_0_rgba(0,0,0,0.35)]">
      <div className="rounded-xl bg-[#89a5dd] p-[8px]">
        <div className="relative h-[500px] w-full overflow-hidden rounded-lg bg-white">
          <img
            src={imgSrc}
            alt="pokemon"
            className="h-full w-full object-contain scale-50 p-5"
            draggable={false}
          />

          <div className="absolute right-3 top-3 z-10 flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleFace}
              className="rounded-md bg-black/80 px-3 py-2 text-sm text-white hover:bg-black transition"
            >
              {isBack ? "FRONT" : "BACK"}
            </button>

            <FavoriteButton pokemonId={pokemon?.id} />
          </div>
        </div>
      </div>
    </div>
  );
}
