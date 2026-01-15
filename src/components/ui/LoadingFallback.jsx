/** @format */
import Lottie from "lottie-react";
import pokeballAnim from "../../assets/lottie/Pokeball.json";

export default function LoadingFallback() {
  return (
    <div className="w-full min-h-[calc(100vh-80px)] grid place-items-center">
      <div className="flex flex-col items-center justify-center gap-2">
        <div className="w-40 h-40 grid place-items-center">
          <Lottie animationData={pokeballAnim} loop autoplay style={{ width: "100%", height: "100%" }} />
        </div>
      </div>
    </div>
  );
}
