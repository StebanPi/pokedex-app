import { PokemonLayout } from "@/pokedex/layout/PokemonLayout";
import { HomePage } from "@/pokedex/pages/HomePage";
import { PokemonPage } from "@/pokedex/pages/PokemonPage";
import { SearchPage } from "@/pokedex/pages/SearchPage";
import { createBrowserRouter, Navigate } from "react-router";

export const AppRouter = createBrowserRouter([
  {
    path: "/",
    element: <PokemonLayout></PokemonLayout>,
    children: [
      {
        index: true,
        element: <HomePage></HomePage>,
      },
      {
        path: "/pokemon/:id",
        element: <PokemonPage></PokemonPage>,
      },
      {
        path: "/search",
        element: <SearchPage></SearchPage>,
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to={"/"}></Navigate>,
  },
]);
