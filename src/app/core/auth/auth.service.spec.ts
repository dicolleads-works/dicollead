import { TestBed } from "@angular/core/testing";
import { of, throwError } from "rxjs";

import { ApiClientService } from "../api/api-client.service";
import { AuthStateService } from "./auth-state.service";
import { AuthService } from "./auth.service";

describe("AuthService", () => {
  let service: AuthService;
  let state: AuthStateService;
  let api: jasmine.SpyObj<ApiClientService>;

  beforeEach(() => {
    api = jasmine.createSpyObj<ApiClientService>("ApiClientService", [
      "get",
      "post",
      "delete",
    ]);

    TestBed.configureTestingModule({
      providers: [
        {
          provide: ApiClientService,
          useValue: api,
        },
      ],
    });

    service = TestBed.inject(AuthService);
    state = TestBed.inject(AuthStateService);
  });

  it("should restore a valid session", async () => {
    api.post.and.returnValue(
      of({
        user: {
          id: "user-1",
          phoneNumber: "+919876543210",
        },
        accessToken: "access-token",
        accessTokenExpiresAt: new Date(Date.now() + 60_000).toISOString(),
      }),
    );

    await service.initialize();

    expect(state.isAuthenticated()).toBeTrue();
    expect(state.user()?.id).toBe("user-1");
  });

  it("should become unauthenticated when refresh fails", async () => {
    api.post.and.returnValue(throwError(() => new Error("Refresh failed")));

    await service.initialize();

    expect(state.isAuthenticated()).toBeFalse();
    expect(state.session()).toBeNull();
  });

  it("should establish a session after login", () => {
    api.post.and.returnValue(
      of({
        user: {
          id: "user-1",
          phoneNumber: "+919876543210",
        },
        accessToken: "access-token",
        accessTokenExpiresAt: new Date(Date.now() + 60_000).toISOString(),
      }),
    );

    service.login("+919876543210", "246810").subscribe();

    expect(state.isAuthenticated()).toBeTrue();
    expect(state.user()?.phoneNumber).toBe("+919876543210");
  });

  it("should not authenticate when login fails", () => {
    api.post.and.returnValue(throwError(() => new Error("Login failed")));

    service.login("+919876543210", "246810").subscribe({
      error: () => {
        expect(state.isAuthenticated()).toBeFalse();
      },
    });
  });

  it("should clear local state when logout succeeds", () => {
    establishSession();

    api.post.and.returnValue(of(undefined));

    service.logout().subscribe();

    expect(state.isAuthenticated()).toBeFalse();
    expect(state.session()).toBeNull();
  });

  it("should clear local state when logout fails", (done) => {
    establishSession();

    api.post.and.returnValue(throwError(() => new Error("Logout failed")));

    service.logout().subscribe({
      error: () => {
        expect(state.isAuthenticated()).toBeFalse();
        expect(state.session()).toBeNull();
        done();
      },
    });
  });

  function establishSession(): void {
    state.establish({
      user: {
        id: "user-1",
        phoneNumber: "+919876543210",
      },
      accessToken: "access-token",
      accessTokenExpiresAt: new Date(Date.now() + 60_000).toISOString(),
    });
  }
});
