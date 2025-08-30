import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cn } from "@/lib/utils";

// Componente Progress con colores específicos para stats
function Progress({
  className,
  value,
  statName,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> & {
  statName:
    | "hp"
    | "attack"
    | "defense"
    | "special-attack"
    | "special-defense"
    | "speed";
}) {
  const getStatColors = (stat: string) => {
    const colors = {
      hp: { bg: "bg-red-500/20", indicator: "bg-red-500" },
      attack: { bg: "bg-orange-500/20", indicator: "bg-orange-500" },
      defense: { bg: "bg-blue-500/20", indicator: "bg-blue-500" },
      "special-attack": { bg: "bg-purple-500/20", indicator: "bg-purple-500" },
      "special-defense": { bg: "bg-green-500/20", indicator: "bg-green-500" },
      speed: { bg: "bg-yellow-500/20", indicator: "bg-yellow-500" },
    };
    return colors[stat as keyof typeof colors] || colors.hp;
  };

  const colors = getStatColors(statName);

  return (
    <ProgressPrimitive.Root
      className={cn(
        "relative h-2 w-full overflow-hidden rounded-full",
        colors.bg,
        className
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className={cn("h-full w-full flex-1 transition-all", colors.indicator)}
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
      />
    </ProgressPrimitive.Root>
  );
}

export { Progress };
