import { Injectable, signal } from "@angular/core";
import { AppNotification, NotificationType } from "./notification.model";
@Injectable({ providedIn: "root" })
export class NotificationService {
  private readonly state = signal<AppNotification[]>([]);
  readonly notifications = this.state.asReadonly();
  success(t: string, m?: string) {
    return this.add("success", t, m, 4000);
  }
  info(t: string, m?: string) {
    return this.add("info", t, m, 5000);
  }
  warning(t: string, m?: string) {
    return this.add("warning", t, m, 7000);
  }
  error(t: string, m?: string) {
    return this.add("error", t, m, 9000);
  }
  dismiss(id: string): void {
    this.state.update((x) => x.filter((n) => n.id !== id));
  }
  clear(): void {
    this.state.set([]);
  }
  private add(
    type: NotificationType,
    title: string,
    message: string | undefined,
    durationMs: number,
  ): string {
    const found = this.state().find(
      (x) => x.type === type && x.title === title && x.message === message,
    );
    if (found) return found.id;
    const id = crypto.randomUUID();
    this.state.update((x) => [
      ...x.slice(-2),
      { id, type, title, message, dismissible: true, durationMs },
    ]);
    globalThis.setTimeout(() => this.dismiss(id), durationMs);
    return id;
  }
}
