Dialog from readstash. Use via `window.Readstash.Dialog` (bundle loaded from the root `_ds_bundle.js`).

## Props

```ts
interface DialogProps {
  /** Whether the dialog is currently open. */
  open?: boolean;
  /** Whether the dialog is initially open. To render a controlled dialog, use the `open` prop instead. */
  defaultOpen?: boolean;
  /** Determines if the dialog enters a modal state when open. - `true`: user interaction is limited to just the dialog: focus */
  modal?: boolean | "trap-focus";
  /** Determines whether the dialog should close on outside clicks. */
  disablePointerDismissal?: boolean;
  /** A ref to imperative actions. - `unmount`: When specified, the dialog will not be unmounted when closed. Instead, the `un */
  actionsRef?: React.RefObject<DialogRootActions>;
  /** A handle to associate the dialog with a trigger. If specified, allows external triggers to control the dialog's open sta */
  handle?: DialogPrimitive.Handle<unknown>;
  /** The content of the dialog. This can be a regular React node or a render function that receives the `payload` of the acti */
  children?: unknown;
  /** ID of the trigger that the dialog is associated with. This is useful in conjunction with the `open` prop to create a con */
  triggerId?: string;
  /** ID of the trigger that the dialog is associated with. This is useful in conjunction with the `defaultOpen` prop to creat */
  defaultTriggerId?: string;
}
```
