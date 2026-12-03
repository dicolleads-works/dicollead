import { TestBed } from "@angular/core/testing";

import { AuthStateService } from "./auth-state.service";

describe("AuthStateService", () => {
  let service: AuthStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthStateService);
  });

  it("should reject an expired session", () => {
    const accepted = service.establish({
      user: {
        id: "user-1",
        phoneNumber: "+919876543210",
      },
      accessToken: "expired-token",
      accessTokenExpiresAt: new Date(Date.now() - 1_000).toISOString(),
    });

    expect(accepted).toBeFalse();
    expect(service.isAuthenticated()).toBeFalse();
    expect(service.session()).toBeNull();
  });

  it("should reject an invalid expiration date", () => {
    const accepted = service.establish({
      user: {
        id: "user-1",
        phoneNumber: "+919876543210",
      },
      accessToken: "invalid-token",
      accessTokenExpiresAt: "invalid-date",
    });

    expect(accepted).toBeFalse();
    expect(service.isAuthenticated()).toBeFalse();
  });

  it("should establish a valid session", () => {
    const accepted = service.establish({
      user: {
        id: "user-1",
        phoneNumber: "+919876543210",
      },
      accessToken: "valid-token",
      accessTokenExpiresAt: new Date(Date.now() + 60_000).toISOString(),
    });

    expect(accepted).toBeTrue();
    expect(service.isAuthenticated()).toBeTrue();
    expect(service.user()?.id).toBe("user-1");
  });

  it("should clear the current session", () => {
    service.establish({
      user: {
        id: "user-1",
        phoneNumber: "+919876543210",
      },
      accessToken: "valid-token",
      accessTokenExpiresAt: new Date(Date.now() + 60_000).toISOString(),
    });

    service.clear();

    expect(service.isAuthenticated()).toBeFalse();
    expect(service.session()).toBeNull();
    expect(service.user()).toBeNull();
  });
});
