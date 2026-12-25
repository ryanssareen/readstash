import * as React from 'react';

/**
 * Avatar — from readstash@0.1.0.
 */
export interface AvatarProps {
  /** Allows getting a ref to the component instance. Once the component unmounts, React will set `ref.current` to `null` (or  */
  ref?: React.Ref;
  id?: string;
  children?: React.ReactNode;
  /** CSS class applied to the element, or a function that returns a class based on the component's state. */
  className?: string | ((state: AvatarRootState) => string | undefined);
  /** Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a */
  render?: React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | ComponentRenderFn<HTMLProps, AvatarRootState>;
  /** Style applied to the element, or a function that returns a style object based on the component's state. */
  style?: React.CSSProperties | ((state: AvatarRootState) => React.CSSProperties | undefined);
  size?: "default" | "sm" | "lg";
}

export declare const Avatar: React.ComponentType<AvatarProps>;
