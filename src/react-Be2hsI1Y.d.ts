import type * as React from 'react';
import type { Root } from 'react-dom/client';
import type { JSX } from 'react/jsx-runtime';

export function t(): {
  Fragment: typeof React.Fragment;
  jsx: typeof import('react/jsx-runtime').jsx;
  jsxs: typeof import('react/jsx-runtime').jsxs;
};

export function yn(): typeof React;
export function _n(): { createRoot(container: Element | DocumentFragment): Root };
export type { JSX };

