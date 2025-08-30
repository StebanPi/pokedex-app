import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Heart, Zap, Shield, Swords } from "lucide-react";

import { useNavigate, useParams, useSearchParams } from "react-router";
import { getPokemonByName } from "../actions/get-pokemon-by-name";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { LoadingScreen } from "@/components/custom/CustomLoading";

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

export function PokemonPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const hasSearchQuery = searchParams.has("q");

  const {
    data: pokemonData,
    isError,
    isLoading,
  } = useQuery({
    queryKey: ["pokemon", id],
    queryFn: () => getPokemonByName(id!),
    retry: false, // 👈 importante: que no reintente en error 404
    staleTime: 1000 * 60 * 5,
    enabled: !!id,
  });

  useEffect(() => {
    if (isError) {
      navigate("/");
    }
  }, [isError, navigate]);

  const maxStat = pokemonData
    ? Math.max(...pokemonData.stats.map((stat) => stat.base_stat))
    : 100;

  if (isLoading) return <LoadingScreen />;

  return (
    <div className="min-h-screen ">
      <div className="container mx-auto px-4 py-8">
        {/* Header con botón de regreso */}
        <div className="mb-6">
          <Button
            variant="outline"
            className="mb-4 bg-transparent"
            onClick={() => {
              // Si hay una búsqueda activa, volver a la página de búsqueda con el query parameter
              if (hasSearchQuery) {
                navigate(`/search?${searchParams.toString()}`);
              } else {
                // Si no hay búsqueda, volver a la página principal
                navigate("/");
              }
            }}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al Pokédex
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Información principal */}
          <Card className="bg-white dark:bg-black/60">
            <CardHeader className="text-center">
              <div className="relative w-48 h-48 mx-auto mb-4">
                <img
                  src={
                    pokemonData?.sprites?.other?.["official-artwork"]
                      ?.front_default ||
                    pokemonData?.sprites?.front_default ||
                    "/placeholder.svg"
                  }
                  alt={pokemonData?.name}
                  className="object-contain"
                />
              </div>
              <CardTitle className="text-3xl font-bold capitalize text-gray-900 dark:text-white">
                {pokemonData?.name}
              </CardTitle>
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                #{pokemonData?.id.toString().padStart(3, "0")}
              </p>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Tipos */}
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                  Tipos
                </h3>
                <div className="flex justify-center gap-2">
                  {pokemonData?.types.map((typeObj) => (
                    <Badge
                      key={typeObj.type.name}
                      className={`${
                        typeColors[typeObj.type.name] || "bg-gray-400"
                      } text-white px-4 py-2 text-sm capitalize`}
                    >
                      {typeObj.type.name}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Información física */}
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/30 rounded-lg">
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Altura
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {pokemonData && (pokemonData?.height / 10).toFixed(1)}m
                  </p>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/30 rounded-lg">
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Peso
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {pokemonData && (pokemonData?.weight / 10).toFixed(1)}kg
                  </p>
                </div>
              </div>

              {/* Experiencia base */}
              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                  Experiencia Base
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {pokemonData?.base_experience} puntos
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Estadísticas */}
          <Card className="bg-white dark:bg-black/60">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                Estadísticas Base
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                {pokemonData?.stats.map((statObj, index) => {
                  const statIcons = {
                    hp: <Heart className="w-5 h-5 text-red-500" />,
                    attack: <Swords className="w-5 h-5 text-red-600" />,
                    defense: <Shield className="w-5 h-5 text-blue-600" />,
                    "special-attack": (
                      <Zap className="w-5 h-5 text-purple-500" />
                    ),
                    "special-defense": (
                      <Shield className="w-5 h-5 text-green-600" />
                    ),
                    speed: <Zap className="w-5 h-5 text-yellow-500" />,
                  };

                  const statNames = {
                    hp: "HP",
                    attack: "Ataque",
                    defense: "Defensa",
                    "special-attack": "At. Especial",
                    "special-defense": "Def. Especial",
                    speed: "Velocidad",
                  };

                  return (
                    <div key={index} className="flex items-center gap-3">
                      {statIcons[
                        statObj.stat.name as keyof typeof statIcons
                      ] || <Heart className="w-5 h-5 text-gray-500" />}
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            {statNames[
                              statObj.stat.name as keyof typeof statNames
                            ] || statObj.stat.name}
                          </span>
                          <span className="text-sm font-bold text-gray-900 dark:text-white">
                            {statObj.base_stat}
                          </span>
                        </div>
                        <Progress
                          value={(statObj.base_stat / maxStat) * 100}
                          className="h-2"
                          statName={statObj.stat.name as keyof typeof statNames}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Total de estadísticas */}
              <div className="pt-4 border-t border-gray-200 dark:border-gray-600">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-900 dark:text-white">
                    Total
                  </span>
                  <span className="text-lg font-bold text-gray-600 dark:text-gray-200">
                    {pokemonData?.stats.reduce(
                      (sum, stat) => sum + stat.base_stat,
                      0
                    )}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Habilidades */}
        <Card className="mt-8 bg-white dark:bg-black/60">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
              Habilidades
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pokemonData?.abilities.map((abilityObj, index) => (
                <div
                  key={index}
                  className="p-4 bg-gray-50 dark:bg-gray-700/30 rounded-lg"
                >
                  <h4 className="font-semibold text-gray-900 dark:text-white capitalize mb-2">
                    {abilityObj.ability?.name || "Habilidad desconocida"}
                    {abilityObj.is_hidden && (
                      <Badge variant="secondary" className="ml-2 text-xs">
                        Oculta
                      </Badge>
                    )}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Slot: {abilityObj.slot}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Movimientos (primeros 8) */}
        <Card className="mt-8 bg-white dark:bg-black/60">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
              Movimientos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {pokemonData?.moves.slice(0, 8).map((moveObj, index) => (
                <div
                  key={index}
                  className="p-3 bg-gray-50 dark:bg-gray-700/30 rounded-lg"
                >
                  <h5 className="font-medium text-gray-900 dark:text-white capitalize text-sm">
                    {moveObj.move.name.replace("-", " ")}
                  </h5>
                </div>
              ))}
            </div>
            {pokemonData && pokemonData?.moves.length > 8 && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 text-center">
                Y {pokemonData?.moves.length - 8} movimientos más...
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
