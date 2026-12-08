import type { Observable } from "rxjs";
import { EMPTY, of } from "rxjs";
import { map, shareReplay } from "rxjs/operators";

import { single$ } from "~/utils/to-value-obs";

export default defineNuxtPlugin({
  name: "use-platform",
  enforce: "pre",
  setup: () => {
    const isBrowser = import.meta.client;

    const platformBrowser$: Observable<void> = (
      isBrowser ? of(void 0) : EMPTY
    ).pipe(shareReplay({ bufferSize: 1, refCount: false }));

    const win = isBrowser ? globalThis.window : undefined;
    const window$: Observable<Window> = single$(win ? of(win) : EMPTY);
    const elRoot$ = window$.pipe(map((w) => w.document.documentElement));

    return {
      provide: {
        platformBrowser$,
        window$,
        elRoot$,
      },
    };
  },
});
