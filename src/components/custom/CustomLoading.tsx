const Spinner = ({ className = "" }) => {
  return (
    <div
      className={`animate-spin rounded-full border-2 border-muted border-t-foreground h-8 w-8 ${className}`}
      role="status"
      aria-label="Loading"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
};

// Componente LoadingScreen principal
export const LoadingScreen = ({
  text = "Cargando Pokemons...",
  show = true,
}) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-background/90 backdrop-blur-sm z-50">
      <div className="flex flex-col items-center space-y-4">
        <Spinner />
        <p className="text-lg font-medium text-foreground animate-pulse">
          {text}
        </p>
      </div>
    </div>
  );
};
