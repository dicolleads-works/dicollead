import { Injectable, signal } from "@angular/core";
import { fromEvent, merge } from "rxjs";
import { map } from "rxjs/operators";

@Injectable({ providedIn: "root" })
export class ConnectivityService {
  readonly isOnline = signal(navigator.onLine);

  constructor() {
    merge(
      fromEvent(window, "online").pipe(map(() => true)),
      fromEvent(window, "offline").pipe(map(() => false)),
    ).subscribe((value) => this.isOnline.set(value));
  }
}
