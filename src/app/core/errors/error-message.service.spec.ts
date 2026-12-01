import { HttpErrorResponse } from "@angular/common/http";
import { TestBed } from "@angular/core/testing";
import { ErrorMessageService } from "./error-message.service";
describe("ErrorMessageService", () => {
  it("maps network failures", () => {
    TestBed.configureTestingModule({});
    const s = TestBed.inject(ErrorMessageService);
    expect(s.map(new HttpErrorResponse({ status: 0 })).message).toContain(
      "unavailable",
    );
  });
});
