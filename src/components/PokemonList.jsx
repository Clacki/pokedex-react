/** @format */
import { useState } from "react";
import ballImg from "/src/assets/ballImg.png";
import { useNavigate } from "react-router-dom";

function PokemonList({ p, selected, onClick }) {
  const navigate = useNavigate();
  const [imgLoaded, setImgLoaded] = useState(false);

  // 두번 선택시 이동
  const handleClick = () => {
    if (selected) {
      navigate(`/detail/${p.id}`);
      return;
    }
    onClick?.(p);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={[
        "w-full text-center",
        "flex items-center gap-3",
        "rounded-l-[100px] border",
        "rounded-r-[15px] border",
        "px-3 py-2",
        "h-[100px]",
        "transition",
        selected
          ? "bg-[#F39A3A] border-[#D17B1E] shadow-[0_2px_0_rgba(0,0,0,0.15)]"
          : "bg-[#fdebb9] border-[#D7C28E] hover:bg-[#F4DFA4]",
      ].join(" ")}
    >
      <div className="h-20 w-20 shrink-0 rounded-full overflow-hidden flex items-center justify-center border border-black/10 bg-[#efdaa5]">
        {selected && <img src={ballImg} alt="selected" className="h-full w-full object-cover" />}
      </div>

      {/* 이미지 로딩만 */}
      <div className="relative h-20 w-20 shrink-0">
        {!imgLoaded && <div className="absolute inset-0 animate-pulse rounded-md bg-black/10" />}
        <img
          src={p.front}
          alt={p.name}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          className={[
            "h-20 w-20 object-contain transition-opacity duration-200",
            imgLoaded ? "opacity-100" : "opacity-0",
          ].join(" ")}
        />
      </div>

      <div className="w-20 font-mono text-4xl text-[#494132]">No.{String(p.id).padStart(3, "0")}</div>
      <div className="flex-1 truncate font-semibold text-4xl text-[#494132]">{p.name}</div>
    </button>
  );
}

export default PokemonList;
