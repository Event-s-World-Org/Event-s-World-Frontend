import { Signal, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter, map, startWith } from 'rxjs';

/** The value of a route parameter anywhere in the active route tree, updated on every navigation. */
export function injectRouteParam(name: string): Signal<string | null> {
  const router = inject(Router);
  const read = (): string | null => {
    let snapshot: ActivatedRouteSnapshot | null = router.routerState.snapshot.root;
    let value: string | null = null;
    while (snapshot) {
      value = snapshot.paramMap.get(name) ?? value;
      snapshot = snapshot.firstChild;
    }
    return value;
  };

  return toSignal(
    router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(read),
      startWith(read()),
    ),
    { requireSync: true },
  );
}
