// SupportHandler.ts
import { SupportRequest } from "./SupportRequest";

export abstract class SupportHandler {
  protected next?: SupportHandler;

  setNext(handler: SupportHandler) {
    this.next = handler;
    return handler;
  }

  handle(request: SupportRequest): string {
    if (this.canHandle(request)) {
      return this.solve(request);
    }

    if (this.next) {
      return this.next.handle(request);
    }

    return "Sorry, no one can help with this issue";
  }

  abstract canHandle(request: SupportRequest): boolean;
  abstract solve(request: SupportRequest): string;
}
