import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link, useSearchParams } from "react-router";
import type { Pokemon } from "../interface/Pokemon";

interface PokemonCardProps {
  pokemon: Pokemon;
}

const typeColors: Record<string, string> = {
  fire: "bg-red-500",
  water: "bg-blue-500",
  grass: "bg-green-500",
  electric: "bg-yellow-500",
  psychic: "bg-purple-500",
  ice: "bg-cyan-400",
  dragon: "bg-indigo-600",
  dark: "bg-gray-800",
  fairy: "bg-pink-400",
  normal: "bg-gray-400",
  fighting: "bg-red-700",
  poison: "bg-purple-600",
  ground: "bg-yellow-600",
  flying: "bg-indigo-400",
  bug: "bg-green-400",
  rock: "bg-yellow-800",
  ghost: "bg-purple-700",
  steel: "bg-gray-500",
};

export function PokemonCard({ pokemon }: PokemonCardProps) {
  const [searchParams] = useSearchParams();
  const queryString = searchParams.toString();
  const linkTo = queryString
    ? `/pokemon/${pokemon.name}?${queryString}`
    : `/pokemon/${pokemon.name}`;

  return (
    <Link to={linkTo}>
      {/* Card del Pokémon */}
      <>
        <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-black/60 border-gray-200 dark:border-gray-700">
          <CardContent className="p-4">
            <div className="text-center space-y-3">
              {/* Imagen del Pokémon */}
              <div className="relative w-24 h-24 mx-auto mb-3">
                <img
                  src={pokemon.sprites.front_default}
                  alt={pokemon.name}
                  className="object-contain group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Número y nombre */}
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                  #{pokemon.id.toString().padStart(3, "0")}
                </p>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white capitalize">
                  {pokemon.name}
                </h3>
              </div>

              {/* Tipos */}
              <div className="flex justify-center gap-1 flex-wrap">
                {pokemon.types.map((tipo) => (
                  <Badge
                    key={tipo.type.name}
                    className={`${
                      typeColors[tipo.type.name] || "bg-gray-400"
                    } text-white text-xs px-2 py-1 capitalize`}
                  >
                    {tipo.type.name}
                  </Badge>
                ))}
              </div>

              {/* Estadísticas básicas */}
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="text-center">
                  <p className="text-gray-500 dark:text-gray-400">Altura</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {pokemon.height}m
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-gray-500 dark:text-gray-400">Peso</p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {pokemon.weight}kg
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </>
    </Link>
  );
}
