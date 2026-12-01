import { computed, Injectable, signal } from "@angular/core";
@Injectable({ providedIn: "root" })
export class LoadingService {
  private readonly count = signal(0);
  readonly isLoading = computed(() => this.count() > 0);
  start(): void {
    this.count.update((v) => v + 1);
  }
  stop(): void {
    this.count.update((v) => Math.max(0, v - 1));
  }
}
