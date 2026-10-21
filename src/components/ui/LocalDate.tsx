'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const clientSnapshot = () => false;
const serverSnapshot = () => true;

// Match the server during hydration, then retain the visitor's original local date display.
export function LocalDate({ value, month = 'short', numeric = false }: { value: string; month?: 'short' | 'long'; numeric?: boolean }) {
  const server = useSyncExternalStore(subscribe, clientSnapshot, serverSnapshot);
  const result = new Date(value).toLocaleDateString('en-US', {
    month: numeric ? 'numeric' : month, day: 'numeric', year: 'numeric', ...(server ? { timeZone: 'UTC' } : {}),
  });
  return numeric ? result.replace(/\//g, '.') : result;
}
