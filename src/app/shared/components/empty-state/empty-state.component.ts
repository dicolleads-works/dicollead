import { Component, input, output } from "@angular/core";
@Component({
  selector: "app-empty-state",
  standalone: true,
  template: `<section class="page-state">
    <h2>{{ title() }}</h2>
    <p>{{ message() }}</p>
    @if (actionLabel()) {
      <button type="button" (click)="action.emit()">{{ actionLabel() }}</button>
    }
  </section>`,
})
export class EmptyStateComponent {
  readonly title = input.required<string>();
  readonly message = input.required<string>();
  readonly actionLabel = input("");
  readonly action = output<void>();
}
