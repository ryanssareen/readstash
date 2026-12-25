import * as React from 'react';

/**
 * Card — from readstash@0.1.0.
 */
export interface CardProps {
  /** Allows getting a ref to the component instance. Once the component unmounts, React will set `ref.current` to `null` (or  */
  ref?: React.Ref;
  className?: string;
  id?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  size?: "default" | "sm";
}

export declare const Card: React.ComponentType<CardProps>;
