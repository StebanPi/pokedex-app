import { Input } from "@/components/ui/input";
import {
  NavigationMenu,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { Search } from "lucide-react";
import { Link } from "react-router";
import * as React from "react";
import { Card } from "@/components/ui/card";

interface Props {
  handleInput: (
    e: React.KeyboardEvent<HTMLInputElement>,
    input: string
  ) => void;
  searchValue?: string;
  onInputChange?: (value: string) => void;
}

export default function CustomNavbar({
  handleInput,
  searchValue = "",
  onInputChange,
}: Props) {
  const [input, setInput] = React.useState(searchValue);

  // Sincronizar el input con el valor de búsqueda cuando cambie
  React.useEffect(() => {
    setInput(searchValue);
  }, [searchValue]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInput(newValue);

    // Si hay una función callback, llamarla
    if (onInputChange) {
      onInputChange(newValue);
    }
  };

  return (
    <Card className="p-3 mx-auto w-[70%] bg-black/60">
      <nav>
        <div className="container mx-auto flex items-center space-x-4 justify-between px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4">
            <Link
              to="/"
              className="text-2xl font-bold flex items-center gap-2.5"
              onClick={() => {
                // Limpiar el input al hacer clic en el logo
                setInput("");
              }}
            >
              <img src="./icon.png" className="w-10" alt="" />
              Pokedex
            </Link>

            <NavigationMenu className="ml-4">
              <NavigationMenuList></NavigationMenuList>
            </NavigationMenu>
          </div>
          <div className="flex items-center space-x-4">
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar..."
                className="pl-8"
                value={input}
                onChange={handleInputChange}
                onKeyDown={(e) => handleInput(e, input)}
              />
            </form>
          </div>
        </div>
      </nav>
    </Card>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
