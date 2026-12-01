import { Routes } from "@angular/router";
export const routes: Routes = [
  {
    path: "auth",
    loadChildren: () =>
      import("./features/authentication/authentication.routes").then(
        (m) => m.AUTHENTICATION_ROUTES,
      ),
  },
  {
    path: "",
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
