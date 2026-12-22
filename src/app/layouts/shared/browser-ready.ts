import { Signal, afterNextRender, signal } from '@angular/core';

/**
 * False on the server and during hydration, true after the first browser render. Parts that
 * depend on browser-only state (the Supabase session) render after it, so the server HTML and the
 * first browser render always match.
 */
export function injectBrowserReady(): Signal<boolean> {
  const ready = signal(false);
  afterNextRender(() => ready.set(true));
  return ready.asReadonly();
}
