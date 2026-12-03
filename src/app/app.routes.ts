import { Routes } from "@angular/router";
import { authGuard } from "./core/guards/auth.guard";
import { guestGuard } from "./core/guards/guest.guard";
export const routes: Routes = [
  {
    path: "auth",
    canMatch: [guestGuard],
    loadChildren: () =>
      import("./features/authentication/authentication.routes").then(
        (m) => m.AUTHENTICATION_ROUTES,
      ),
  },
  {
    path: "",
    canActivate: [authGuard],
    loadComponent: () =>
      import("./layout/app-shell/app-shell.component").then(
        (m) => m.AppShellComponent,
      ),
    children: [
      {
        path: "tasks",
        loadChildren: () =>
          import("./features/tasks/tasks.routes").then((m) => m.TASK_ROUTES),
      },
      {
        path: "settings/devices",
        loadComponent: () =>
          import("./features/devices/pages/device-list/device-list.component").then(
            (m) => m.DeviceListComponent,
          ),
      },
      {
        path: "dashboard",
        loadComponent: () =>
          import("./shared/components/coming-soon/coming-soon.component").then(
            (m) => m.ComingSoonComponent,
          ),
      },
      { path: "", pathMatch: "full", redirectTo: "tasks" },
    ],
  },
  {
    path: "**",
    loadComponent: () =>
      import("./shared/components/not-found/not-found.component").then(
        (m) => m.NotFoundComponent,
      ),
  },
];
