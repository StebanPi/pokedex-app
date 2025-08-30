import { useQuery } from "@tanstack/react-query";
import { getPokemonByPage } from "../actions/get-pokemon-by-page";

export const useFetchPokemonsByPage = (page: number, limit: number = 16) => {
  return useQuery({
    queryKey: ["pokemons", { page }],
    queryFn: () => getPokemonByPage(page, limit),
  });
};
