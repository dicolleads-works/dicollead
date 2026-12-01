import { Component, input, output } from "@angular/core";
@Component({
  selector: "app-confirmation-dialog",
  standalone: true,
  template: `@if (open()) {
    <div class="dialog-backdrop">
      <section class="dialog" role="alertdialog" aria-modal="true">
        <h2>{{ title() }}</h2>
        <p>{{ message() }}</p>
        <div class="dialog-actions">
          <button
            type="button"
            class="button-secondary"
            (click)="cancelled.emit()"
          >
            Cancel</button
          ><button
            type="button"
            class="button-danger"
            (click)="confirmed.emit()"
          >
            Confirm
          </button>
        </div>
      </section>
    </div>
  }`,
})
export class ConfirmationDialogComponent {
  readonly open = input(false);
  readonly title = input("Confirm action");
  readonly message = input.required<string>();
  readonly confirmed = output<void>();
  readonly cancelled = output<void>();
}
