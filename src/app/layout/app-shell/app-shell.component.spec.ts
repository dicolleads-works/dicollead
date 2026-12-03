import { TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";
import { of } from "rxjs";

import { AuthService } from "../../core/auth/auth.service";
import { AppShellComponent } from "./app-shell.component";

describe("AppShellComponent", () => {
  const authServiceMock = {
    logout: jasmine.createSpy("logout").and.returnValue(of(undefined)),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppShellComponent],
      providers: [
        provideRouter([]),
        {
          provide: AuthService,
          useValue: authServiceMock,
        },
      ],
    }).compileComponents();
  });

  it("should create", () => {
    const fixture = TestBed.createComponent(AppShellComponent);

    fixture.detectChanges();

    expect(fixture.componentInstance).toBeTruthy();
  });

  it("should display primary navigation", () => {
    const fixture = TestBed.createComponent(AppShellComponent);

    fixture.detectChanges();

    const navigation = fixture.nativeElement.querySelector(
      '[aria-label="Primary navigation"]',
    );

    expect(navigation).toBeTruthy();
  });
});
