import { pokemonApi } from "../api/pokemon.api";
import type { Pokemon } from "../interface/Pokemon";
import type { PokemonResponse } from "../interface/PokemonResponse";
import { pokemonStats } from "./get-pokemon-by-page";

export const getPokemonAll = async (
  query: string,
  page: number = 0,
  pageSize: number = 20
): Promise<{ results: Pokemon[]; hasMore: boolean; total: number }> => {
  try {
    const { data } = await pokemonApi.get<PokemonResponse>(`?limit=100000`);
    const response = data.results;

    const filtered = response.filter((pokemon) =>
      pokemon.name.toLowerCase().includes(query.toLowerCase())
    );

    const total = filtered.length;
    const startIndex = page * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedResults = filtered.slice(startIndex, endIndex);

    if (paginatedResults.length === 0) {
      return { results: [], hasMore: false, total };
    }

    // ✅ Correcto - declara el tipo real que puede contener null
    const pokemonResults: (Pokemon | null)[] = await Promise.all(
      paginatedResults.map(async (pokemon) => {
        try {
          return await pokemonStats(pokemon);
        } catch (error) {
          console.error(`Failed to fetch stats for ${pokemon.name}:`, error);
          return null;
        }
      })
    );

    // Ahora filtra para obtener solo los Pokemon válidos
    const pokemons: Pokemon[] = pokemonResults.filter(
      (pokemon): pokemon is Pokemon => pokemon !== null
    );

    return {
      results: pokemons,
      hasMore: endIndex < total,
      total,
    };
  } catch (error) {
    console.error("Failed to fetch Pokemon list:", error);
    throw new Error("Unable to search Pokemon");
  }
};
