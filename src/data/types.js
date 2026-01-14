/** @format */

export const TYPE_META = {
  normal: { ko: "노말", badge: "bg-zinc-500 text-white" },
  fire: { ko: "불꽃", badge: "bg-orange-500 text-white" },
  water: { ko: "물", badge: "bg-sky-500 text-white" },
  electric: { ko: "전기", badge: "bg-yellow-400 text-black" },
  grass: { ko: "풀", badge: "bg-green-500 text-white" },
  ice: { ko: "얼음", badge: "bg-cyan-300 text-black" },
  fighting: { ko: "격투", badge: "bg-red-700 text-white" },
  poison: { ko: "독", badge: "bg-purple-600 text-white" },
  ground: { ko: "땅", badge: "bg-amber-600 text-white" },
  flying: { ko: "비행", badge: "bg-indigo-400 text-white" },
  psychic: { ko: "에스퍼", badge: "bg-pink-500 text-white" },
  bug: { ko: "벌레", badge: "bg-lime-600 text-white" },
  rock: { ko: "바위", badge: "bg-stone-600 text-white" },
  ghost: { ko: "고스트", badge: "bg-violet-700 text-white" },
  dragon: { ko: "드래곤", badge: "bg-indigo-700 text-white" },
  dark: { ko: "악", badge: "bg-neutral-800 text-white" },
  steel: { ko: "강철", badge: "bg-slate-500 text-white" },
  fairy: { ko: "페어리", badge: "bg-fuchsia-400 text-white" },
};

export const getTypeMeta = (en) => TYPE_META[en] ?? { ko: en, badge: "bg-black/40 text-white" };

export const getTypeKo = (en) => getTypeMeta(en).ko;
export const getTypeBadge = (en) => getTypeMeta(en).badge;
