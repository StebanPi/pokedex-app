import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";

export const useSearchPokemons = () => {
  const [searchInput, setSearchInput] = useState("");
  const [searchParams] = useSearchParams();
  const query: string = searchParams.get("q") || "";
  const navigate = useNavigate();

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    input: string
  ) => {
    if (e.key === "Enter") {
      if (input.trim() === "") {
        // Limpiar el parámetro q y navegar a "/"
        navigate("/", { replace: true });
        setSearchInput("");
        return;
      }

      // Navegar directamente con el parámetro q en la URL
      navigate(`/search?q=${encodeURIComponent(input.trim())}`, {
        replace: true,
      });
      setSearchInput(input.trim());
    }
  };

  // Este efecto ya no es necesario porque establecemos q directamente en la navegación

  // Efecto para sincronizar el input con la URL cuando se carga la página
  useEffect(() => {
    if (query.length > 0) {
      setSearchInput(query);
    } else {
      // Si no hay query en la URL, limpiar el input
      setSearchInput("");
    }
  }, [query]);

  // Limpiar el parámetro q cuando el componente se desmonte
  useEffect(() => {
    return () => {
      // Solo limpiar si estamos navegando a una ruta que no es search
      const currentPath = window.location.pathname;
      if (!currentPath.includes("/search") && searchParams.has("q")) {
        const newSearchParams = new URLSearchParams(searchParams);
        newSearchParams.delete("q");
        const searchString = newSearchParams.toString();
        const newUrl = searchString
          ? `${currentPath}?${searchString}`
          : currentPath;
        window.history.replaceState({}, "", newUrl);
      }
    };
  }, [searchParams]);

  return {
    searchInput,
    handleKeyDown,
  };
};
