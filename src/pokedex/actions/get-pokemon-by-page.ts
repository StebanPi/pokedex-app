import axios from "axios";
import { pokemonApi } from "../api/pokemon.api";
import type { PokemonResponse, PokemonUrl } from "../interface/PokemonResponse";
import type { Pokemon } from "../interface/Pokemon";

export const pokemonStats = async (pokemon: PokemonUrl): Promise<Pokemon> => {
  const { data } = await axios({
    url: pokemon.url,
    method: "GET",
  });
  return data;
};

export const getPokemonByPage = async (page: number, limit: number) => {
  const { data } = await pokemonApi.get<PokemonResponse>("/", {
    params: {
      offset: (page - 1) * limit,
      limit,
    },
  });
  const response = data.results;

  const pokemons: Pokemon[] = await Promise.all(
    response.map(async (pokemon) => {
      return await pokemonStats(pokemon);
    })
  );

  return pokemons;
};
