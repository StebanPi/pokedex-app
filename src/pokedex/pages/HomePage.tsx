import { PokemonGrid } from "../components/PokemonGrid";

import type { Pokemon } from "../interface/Pokemon";
import { LoadingScreen } from "@/components/custom/CustomLoading";
import { useEffect } from "react";
import { CustomPagination } from "@/components/custom/CustomPagination";
import { useHomePage } from "../hooks/useHomePage";
import { useFetchPokemonsByPage } from "../hooks/useFetchPokemonsByPage";

export const HomePage = () => {
  const { page, isPageChanging, setIsPageChanging } = useHomePage();

  const {
    data,
    isLoading: isQueryLoading,
    isFetching,
  } = useFetchPokemonsByPage(page);

  useEffect(() => {
    if (page === 1) return;

    setIsPageChanging(true);
    const timer = setTimeout(() => {
      setIsPageChanging(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [page, setIsPageChanging]);

  const pokemons: Pokemon[] = data || [];

  // Loading inicial (primera carga)
  if (isQueryLoading && !data) {
    return <LoadingScreen />;
  }

  // Loading al cambiar página
  if (isPageChanging) {
    return <LoadingScreen />;
  }

  return (
    <div className="relative">
      {/* Indicador sutil cuando está fetching */}
      {isFetching && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-blue-500 animate-pulse z-10" />
      )}

      <PokemonGrid pokemonData={pokemons} isLoading={false} />

      <div className="my-8">
        <CustomPagination />
      </div>
    </div>
  );
};
