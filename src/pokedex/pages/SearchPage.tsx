import { PokemonGrid } from "../components/PokemonGrid";
import { useOutletContext } from "react-router";
import { useEffect, useState } from "react";
import { useFetchPokemonsAll } from "../hooks/useFetchPokemonsAll";
import type { Pokemon } from "../interface/Pokemon";
import { LoadingScreen } from "@/components/custom/CustomLoading";

export const SearchPage = () => {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const query: string = useOutletContext();
  const { data, isLoading } = useFetchPokemonsAll(query);

  useEffect(() => {
    if (!data) return;
    setPokemons(data.results);
  }, [data]);

  if (isLoading && !data) {
    return <LoadingScreen />;
  }

  return (
    <div className="relative mb-8">
      <PokemonGrid pokemonData={pokemons} isLoading={false} />
    </div>
  );
};
