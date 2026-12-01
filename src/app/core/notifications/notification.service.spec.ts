import { TestBed } from "@angular/core/testing";
import { NotificationService } from "./notification.service";
describe("NotificationService", () => {
  it("adds and dismisses", () => {
    TestBed.configureTestingModule({});
    const s = TestBed.inject(NotificationService);
    const id = s.success("Saved");
    expect(s.notifications().length).toBe(1);
    s.dismiss(id);
    expect(s.notifications().length).toBe(0);
  });
});
