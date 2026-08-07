import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  bleed?: boolean;
};

export function Container({ children, className, as: Tag = "div", bleed = false }: ContainerProps) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full",
        bleed ? "max-w-[1680px] px-0" : "max-w-[1440px] px-5 sm:px-8 lg:px-12",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
