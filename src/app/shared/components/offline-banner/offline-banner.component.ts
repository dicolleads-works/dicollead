import { Component, inject } from "@angular/core";
import { ConnectivityService } from "../../../core/network/connectivity.service";
@Component({
  selector: "app-offline-banner",
  standalone: true,
  template: `@if (!connection.isOnline()) {
    <div class="offline-banner" role="status">
      You are offline. Online operations may not complete.
    </div>
  }`,
})
export class OfflineBannerComponent {
  readonly connection = inject(ConnectivityService);
}
