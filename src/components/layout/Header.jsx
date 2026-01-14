/** @format */
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="relative w-full h-20 flex items-center justify-center bg-[linear-gradient(to_bottom,#ff4b4b_0px,#ff4b4b_32px,#e23434_32px,#e23434_48px,#b10f0f_48px,#b10f0f_100%)] border-b border-black/40 shadow-[0_4px_0_rgba(0,0,0,0.45)]">
      <Link to="/" aria-label="메인으로 이동">
        <h1 className="font-pixel text-white text-3xl drop-shadow-[0_2px_0_rgba(0,0,0,0.6)] select-none hover:brightness-110 active:translate-y-[1px]">
          Pokédex
        </h1>
      </Link>
      <Link
        to="/favorites"
        className="absolute right-4 top-1/2 -translate-y-1/2 inline-flex items-center gap-2 rounded-md border border-black/40 bg-white/10 px-3 py-2 text-sm font-bold text-white backdrop-blur-[2px] shadow-[0_2px_0_rgba(0,0,0,0.35)] hover:bg-white/20 active:translate-y-[-10px]"
        aria-label="찜목록으로 이동"
      >
        <span className="leading-none">Favorite</span>
      </Link>
    </header>
  );
}
