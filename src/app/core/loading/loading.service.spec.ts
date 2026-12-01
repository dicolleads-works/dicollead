import { TestBed } from "@angular/core/testing";
import { LoadingService } from "./loading.service";
describe("LoadingService", () => {
  let s: LoadingService;
  beforeEach(() => {
    TestBed.configureTestingModule({});
    s = TestBed.inject(LoadingService);
  });
  it("tracks concurrent requests", () => {
    s.start();
    s.start();
    s.stop();
    expect(s.isLoading()).toBeTrue();
    s.stop();
    expect(s.isLoading()).toBeFalse();
  });
  it("never goes below zero", () => {
    s.stop();
    expect(s.isLoading()).toBeFalse();
  });
});
