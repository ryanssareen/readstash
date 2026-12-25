import * as React from 'react';

/**
 * Badge — from readstash@0.1.0.
 */
export interface BadgeProps {
  /** Allows getting a ref to the component instance. Once the component unmounts, React will set `ref.current` to `null` (or  */
  ref?: React.Ref;
  className?: string;
  id?: string;
  style?: CSSProperties;
  children?: React.ReactNode;
  /** Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a */
  render?: ReactElement<unknown, string | JSXElementConstructor<any>> | ComponentRenderFn<HTMLProps, {}>;
  variant?: "link" | "default" | "secondary" | "destructive" | "outline" | "ghost";
}

export declare const Badge: React.ComponentType<BadgeProps>;
