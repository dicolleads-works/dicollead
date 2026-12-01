import { Component, inject } from "@angular/core";
import { LoadingService } from "../../../core/loading/loading.service";
@Component({
  selector: "app-loading-spinner",
  standalone: true,
  template: `@if (loading.isLoading()) {
    <div class="global-loader" role="status" aria-live="polite">
      <span class="spinner" aria-hidden="true"></span><span>Loading</span>
    </div>
  }`,
})
export class LoadingSpinnerComponent {
  readonly loading = inject(LoadingService);
}
