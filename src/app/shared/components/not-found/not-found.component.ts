import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
@Component({
  selector: "app-not-found",
  standalone: true,
  imports: [RouterLink],
  template: `<main class="page-state">
    <h1>Page not found</h1>
    <p>The requested page does not exist.</p>
    <a class="button-link" routerLink="/tasks">Return to tasks</a>
  </main>`,
})
export class NotFoundComponent {}
