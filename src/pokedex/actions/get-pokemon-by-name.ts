import { pokemonApi } from "../api/pokemon.api";
import type { Pokemon } from "../interface/Pokemon";

export const getPokemonByName = async (name: string): Promise<Pokemon> => {
  const response = await pokemonApi.get<Pokemon>(`/${name}`);
  return response.data; // Axios devuelve los datos en .data
};
