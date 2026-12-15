import { ReactNode } from "react";

const gridVariants = {
  default: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  compact: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
  wide: "grid-cols-1 md:grid-cols-2",
} as const;

type CardGridProps = {
  children?: ReactNode;
  variant?: keyof typeof gridVariants;
  gap?: string;
};

export function CardGrid({ children, variant = "default", gap = "gap-4" }: CardGridProps) {
  return <div className={`grid ${gap} ${gridVariants[variant]}`}>{children}</div>;
}
