import * as React from 'react';

/**
 * Tabs — from readstash@0.1.0.
 */
export interface TabsProps {
  /** The value of the currently active `Tab`. Use when the component is controlled. When the value is `null`, no Tab will be  */
  value?: any;
  /** The default value. Use when the component is not controlled. When the value is `null`, no Tab will be active. */
  defaultValue?: any;
  /** The component orientation (layout flow direction). */
  orientation?: "horizontal" | "vertical";
  /** Allows getting a ref to the component instance. Once the component unmounts, React will set `ref.current` to `null` (or  */
  ref?: React.Ref;
  id?: string;
  children?: React.ReactNode;
  /** CSS class applied to the element, or a function that returns a class based on the component's state. */
  className?: string | ((state: TabsRootState) => string | undefined);
  /** Allows you to replace the component's HTML element with a different tag, or compose it with another component. Accepts a */
  render?: ReactElement<unknown, string | JSXElementConstructor<any>> | ComponentRenderFn<HTMLProps, TabsRootState>;
  /** Style applied to the element, or a function that returns a style object based on the component's state. */
  style?: CSSProperties | ((state: TabsRootState) => React.CSSProperties | undefined);
}

export declare const Tabs: React.ComponentType<TabsProps>;
