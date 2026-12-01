export type NotificationType = "success" | "info" | "warning" | "error";
export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  message?: string;
  dismissible: boolean;
  durationMs?: number;
}
