import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { SidebarComponent } from "../sidebar/sidebar.component";
import { TopNavigationComponent } from "../top-navigation/top-navigation.component";
import { MobileNavigationComponent } from "../mobile-navigation/mobile-navigation.component";
import { LoadingSpinnerComponent } from "../../shared/components/loading-spinner/loading-spinner.component";
import { OfflineBannerComponent } from "../../shared/components/offline-banner/offline-banner.component";
import { ToastContainerComponent } from "../../shared/components/toast-container/toast-container.component";
@Component({
  selector: "app-shell",
  standalone: true,
  imports: [
    RouterOutlet,
    SidebarComponent,
    TopNavigationComponent,
    MobileNavigationComponent,
    LoadingSpinnerComponent,
    OfflineBannerComponent,
    ToastContainerComponent,
  ],
  template: `<a class="skip-link" href="#main-content">Skip to content</a
    ><app-offline-banner /><app-top-navigation />
    <div class="app-layout">
      <app-sidebar />
      <main id="main-content" class="app-content" tabindex="-1">
        <router-outlet />
      </main>
    </div>
    <app-mobile-navigation /><app-loading-spinner /><app-toast-container />`,
})
export class AppShellComponent {}
