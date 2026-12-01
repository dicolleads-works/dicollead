import { Component, input, output } from "@angular/core";
@Component({
  selector: "app-error-state",
  standalone: true,
  template: `<section class="page-state" role="alert">
    <h2>{{ title() }}</h2>
    <p>{{ message() }}</p>
    <button type="button" (click)="retry.emit()">{{ retryLabel() }}</button>
  </section>`,
})
export class ErrorStateComponent {
  readonly title = input("Something went wrong");
  readonly message = input.required<string>();
  readonly retryLabel = input("Try again");
  readonly retry = output<void>();
}
