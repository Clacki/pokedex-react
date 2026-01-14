/** @format */
import { useState } from "react";

export default function PokedexSearchBox({ value, onChange }) {
  const [local, setLocal] = useState(value ?? "");

  return (
    <div className="mt-6 w-[500px] rounded-2xl bg-[#f4dc6c] p-[10px] shadow-[2px_2px_0_rgba(0,0,0,0.35)]">
      <div className="rounded-xl bg-[#89a5dd] p-[8px]">
        <div className="rounded-lg bg-white p-3">
          <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
            <input
              value={local}
              onChange={(e) => {
                const v = e.target.value;
                setLocal(v); //화면 입력은 로컬이 책임 (IME 안정)
                onChange(v); //부모는 URL/검색 갱신용으로만 사용
              }}
              className="flex-1 rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-black/20"
              placeholder="검색할 포켓몬을 입력해주세요"
            />
            <button type="button" className="rounded-md bg-black px-4 py-2 text-sm text-white">
              Go
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
