/**
 * React 19 + @types/react v19 removed the *global* `JSX` namespace in favor of
 * the module-scoped `React.JSX`. This ambient shim re-exposes `JSX.Element`
 * globally so component return-type annotations stay terse and readable across
 * the feature, without importing the React namespace into every file.
 */
import type * as React from "react";

declare global {
  namespace JSX {
    type Element = React.JSX.Element;
    type ElementType = React.JSX.ElementType;
    interface IntrinsicElements extends React.JSX.IntrinsicElements {}
    interface ElementChildrenAttribute
      extends React.JSX.ElementChildrenAttribute {}
    interface IntrinsicAttributes extends React.JSX.IntrinsicAttributes {}
  }
}

export {};
