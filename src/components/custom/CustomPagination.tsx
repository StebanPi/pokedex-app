import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { Button } from "../ui/button";
import { useSearchParams } from "react-router";

interface Props {
  maxVisiblePages?: number;
  totalPages?: number;
}

export const CustomPagination = ({
  maxVisiblePages = 5,
  totalPages = 80,
}: Props) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const queryPage = searchParams.get("page") ?? "1";
  const page = isNaN(+queryPage) ? 1 : +queryPage;

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return;

    searchParams.set("page", newPage.toString());
    setSearchParams(searchParams);
  };

  // Función para calcular qué páginas mostrar
  const getVisiblePages = () => {
    if (totalPages <= maxVisiblePages) {
      // Si hay pocas páginas, mostrar todas
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const half = Math.floor(maxVisiblePages / 2);
    let start = page - half;
    let end = page + half;

    // Ajustar si estamos cerca del inicio
    if (start < 1) {
      start = 1;
      end = maxVisiblePages;
    }

    // Ajustar si estamos cerca del final
    if (end > totalPages) {
      end = totalPages;
      start = totalPages - maxVisiblePages + 1;
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  const visiblePages = getVisiblePages();
  const showStartEllipsis = visiblePages[0] > 2;
  const showEndEllipsis =
    visiblePages[visiblePages.length - 1] < totalPages - 1;

  return (
    <div className="flex items-center justify-center space-x-2">
      {/* Botón Anterior */}
      <Button
        variant="outline"
        size="sm"
        disabled={page === 1}
        onClick={() => handlePageChange(page - 1)}
        className="flex items-center gap-1"
      >
        <ChevronLeft className="h-4 w-4" />
        Anterior
      </Button>

      {/* Primera página */}
      {visiblePages[0] > 1 && (
        <>
          <Button
            variant={page === 1 ? "default" : "outline"}
            size="sm"
            onClick={() => handlePageChange(1)}
          >
            1
          </Button>
          {showStartEllipsis && (
            <Button variant="ghost" size="sm" disabled>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          )}
        </>
      )}

      {/* Páginas visibles */}
      {visiblePages.map((pageNum) => (
        <Button
          key={pageNum}
          variant={page === pageNum ? "default" : "outline"}
          size="sm"
          onClick={() => handlePageChange(pageNum)}
          className={
            page === pageNum ? "bg-primary text-primary-foreground" : ""
          }
        >
          {pageNum}
        </Button>
      ))}

      {/* Última página */}
      {visiblePages[visiblePages.length - 1] < totalPages && (
        <>
          {showEndEllipsis && (
            <Button variant="ghost" size="sm" disabled>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          )}
          <Button
            variant={page === totalPages ? "default" : "outline"}
            size="sm"
            onClick={() => handlePageChange(totalPages)}
          >
            {totalPages}
          </Button>
        </>
      )}

      {/* Botón Siguiente */}
      <Button
        variant="outline"
        size="sm"
        disabled={page === totalPages}
        onClick={() => handlePageChange(page + 1)}
        className="flex items-center gap-1"
      >
        Siguiente
        <ChevronRight className="h-4 w-4" />
      </Button>

      {/* Info adicional (opcional) */}
      <div className="hidden sm:flex items-center text-sm text-muted-foreground ml-4">
        Página {page} de {totalPages}
      </div>
    </div>
  );
};
