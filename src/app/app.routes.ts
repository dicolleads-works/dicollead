import { Routes } from "@angular/router";
import { authGuard } from "./core/guards/auth.guard";
import { guestGuard } from "./core/guards/guest.guard";
export const routes: Routes = [
  {
    path: "auth",
    loadChildren: () =>
      import("./features/authentication/authentication.routes").then(
        (module) => module.AUTHENTICATION_ROUTES,
      ),
  },
  {
    path: "",
    loadComponent: () =>
      import("./layout/app-shell/app-shell.component").then(
        (module) => module.AppShellComponent,
      ),
    children: [
      {
        path: "tasks",
        loadChildren: () =>
          import("./features/tasks/tasks.routes").then(
            (module) => module.TASK_ROUTES,
          ),
      },
      {
        path: "dashboard",
        loadComponent: () =>
          import("./shared/components/coming-soon/coming-soon.component").then(
            (module) => module.ComingSoonComponent,
          ),
      },
      {
        path: "",
        pathMatch: "full",
        redirectTo: "tasks",
      },
    ],
  },
  {
    path: "**",
    loadComponent: () =>
      import("./shared/components/not-found/not-found.component").then(
        (module) => module.NotFoundComponent,
      ),
  },
];
