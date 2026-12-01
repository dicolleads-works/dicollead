import { DOCUMENT, isPlatformBrowser } from "@angular/common";
import {
  DestroyRef,
  inject,
  Injectable,
  PLATFORM_ID,
  signal,
} from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { fromEvent, map, merge } from "rxjs";
@Injectable({ providedIn: "root" })
export class ConnectivityService {
  private readonly platform = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly destroy = inject(DestroyRef);
  readonly isOnline = signal(true);
  constructor() {
    if (!isPlatformBrowser(this.platform)) return;
    const w = this.document.defaultView;
    if (!w) return;
    this.isOnline.set(w.navigator.onLine);
    merge(
      fromEvent(w, "online").pipe(map(() => true)),
      fromEvent(w, "offline").pipe(map(() => false)),
    )
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe((v) => this.isOnline.set(v));
  }
}
