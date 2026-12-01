import { TestBed } from "@angular/core/testing";
import { provideRouter } from "@angular/router";
import { AppShellComponent } from "./app-shell.component";
describe("AppShellComponent", () => {
  it("creates", async () => {
    await TestBed.configureTestingModule({
      imports: [AppShellComponent],
      providers: [provideRouter([])],
    }).compileComponents();
    expect(
      TestBed.createComponent(AppShellComponent).componentInstance,
    ).toBeTruthy();
  });
});
