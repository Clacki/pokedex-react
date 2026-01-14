/** @format */

import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { selectPokemonById } from "../RTK/pokemon/selector";

export default function Detail() {
  const { id } = useParams();
  const pokemon = useSelector(selectPokemonById(Number(id)));

  if (!pokemon) return <div className="p-6">Loading...</div>;

  const no = String(pokemon.id).padStart(3, "0");
  const h = Number(pokemon.height);
  const w = Number(pokemon.weight);
  const heightText = Number.isFinite(h) ? (h / 10).toFixed(1) : "-";
  const weightText = Number.isFinite(w) ? (w / 10).toFixed(1) : "-";

  return (
    <div className="min-h-[calc(100vh-80px)] w-full bg-[#4579c8]">
      <div className="mx-auto w-full max-w-[900px] p-6">
        <div className="rounded-lg border-4 border-black/60 bg-white shadow-[0_6px_0_rgba(0,0,0,0.15)]">
          <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-[280px_1fr]">
            {/* 좌측 이미지 영역 */}
            <div className="rounded-md border-2 border-black/30 bg-white p-3">
              <div className="flex h-[260px] items-center justify-center">
                <img
                  src={pokemon.action || pokemon.front}
                  alt={pokemon.name}
                  className="max-h-full max-w-full object-contain scale-[2]"
                />
              </div>
            </div>
            {/* 우측 정보 패널 */}
            <div className="h-full rounded-md border-2 border-black/40 bg-[#efefef] overflow-hidden flex flex-col">
              {/* 번호 / 이름 */}
              <div className="flex items-center gap-3 bg-[#e43a3a] px-4 py-2 text-white">
                <div className="text-sm font-extrabold tracking-wide">No.{no}</div>
                <div className="text-lg font-black">{pokemon.name}</div>
              </div>

              {/* genera  */}
              <div className="border-t border-black/15 bg-[#f7f7f7] px-4 py-2 text-right">
                <div className="text-sm font-bold text-black/70">{pokemon.genera}</div>
              </div>

              {/* type/type */}
              <div className="border-t border-black/15 bg-[#efefef] px-4 py-3 flex-1 flex items-center ">
                <div className="flex flex-wrap gap-2 justify-center">
                  {pokemon.types?.map((t) => (
                    <span
                      key={t.en}
                      className={[
                        "rounded-md px-3 py-1 text-2xl font-semibold",
                        "border border-black/15 shadow-[0_2px_0_rgba(0,0,0,0.12)]",
                        t.badge,
                      ].join(" ")}
                    >
                      {t.ko}
                    </span>
                  ))}
                </div>
              </div>

              {/* height / weight*/}
              <div className="mt-auto border-t border-black/15 bg-[#f7f7f7] px-4 py-3">
                <div className="rounded-md border border-black/20 bg-white px-3 py-2">
                  <div className="grid grid-cols-[90px_1fr] items-center py-2">
                    <div className="text-sm font-extrabold text-black/70">키</div>
                    <div className="text-right text-[15px] font-black text-black/80">{heightText}m</div>
                  </div>

                  <div className="border-t border-dashed border-black/25" />

                  <div className="grid grid-cols-[90px_1fr] items-center py-2">
                    <div className="text-sm font-extrabold text-black/70">몸무게</div>
                    <div className="text-right text-[15px] font-black text-black/80">{weightText}kg</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 하단 설명 박스 */}
          <div className="px-4 pb-4">
            <div className="rounded-md border-4 border-[#f14b4e] border-l-[15px] border-r-[15px] bg-white p-4 text-[15px] font-semibold leading-relaxed text-black/80">
              {pokemon.description}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
