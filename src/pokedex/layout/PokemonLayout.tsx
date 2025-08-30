import { Outlet } from "react-router";
import CustomNavbar from "../../components/custom/CustomNavbar";
import { useSearchPokemons } from "../hooks/useSearchPokemons";

export const PokemonLayout = () => {
  const { handleKeyDown, searchInput } = useSearchPokemons();

  return (
    <div>
      <div>
        <div className="pt-5">
          <CustomNavbar handleInput={handleKeyDown} searchValue={searchInput} />
        </div>
        <div className="absolute top-0 left-0 h-dvh w-dvw -z-40">
          <div className="h-dvh w-dvw bg-black/60 fixed z-10"></div>
          <img
            src="./bg/meridian.jpg"
            className="fixed h-dvh w-dvw object-cover"
            alt=""
          />
        </div>
      </div>
      <div className="w-[70%] mx-auto my-8">
        <Outlet context={searchInput} />
      </div>
    </div>
  );
};
