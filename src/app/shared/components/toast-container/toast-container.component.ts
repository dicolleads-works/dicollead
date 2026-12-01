import { Component, inject } from "@angular/core";
import { NotificationService } from "../../../core/notifications/notification.service";
@Component({
  selector: "app-toast-container",
  standalone: true,
  template: `<section class="toast-region" aria-label="Notifications">
    @for (item of service.notifications(); track item.id) {
      <article
        class="toast toast-{{ item.type }}"
        [attr.role]="item.type === 'error' ? 'alert' : 'status'"
      >
        <div>
          <strong>{{ item.title }}</strong>
          @if (item.message) {
            <p>{{ item.message }}</p>
          }
        </div>
        <button
          type="button"
          (click)="service.dismiss(item.id)"
          [attr.aria-label]="'Dismiss ' + item.title"
        >
          ×
        </button>
      </article>
    }
  </section>`,
})
export class ToastContainerComponent {
  readonly service = inject(NotificationService);
}
