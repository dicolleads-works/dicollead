import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
@Component({
  selector: "app-top-navigation",
  standalone: true,
  imports: [RouterLink],
  template: `<header class="top-nav">
    <a class="brand" routerLink="/tasks">Dicol Lead</a
    ><span>Personal and professional work manager</span>
  </header>`,
})
export class TopNavigationComponent {}
