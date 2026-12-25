import { useRender } from "@base-ui/react/use-render";
import { type VariantProps } from "class-variance-authority";
declare const badgeVariants: (props?: {
    variant?: "default" | "link" | "secondary" | "destructive" | "outline" | "ghost";
} & import("class-variance-authority/types").ClassProp) => string;
declare function Badge({ className, variant, render, ...props }: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>): null;
export { Badge, badgeVariants };
