import { useQuery } from "@tanstack/react-query";
import { getPokemonAll } from "../actions/get-pokemon-all";

export const useFetchPokemonsAll = (query: string) => {
  return useQuery({
    queryKey: ["search-pokemons", { query }],
    queryFn: () => getPokemonAll(query),
  });
};
