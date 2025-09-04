// File: src/handlers/supportHandler.ts
import { SupportRequest } from "../models/supportRequest";

export abstract class SupportHandler {
  protected next?: SupportHandler;

  setNext(handler: SupportHandler): SupportHandler {
    this.next = handler;
    return handler;
  }

  handle(request: SupportRequest): string {
    try {
      if (this.canHandle(request)) {
        return this.solve(request);
      }

      if (this.next) {
        return this.next.handle(request);
      }

      return "Error: No handler available for this complexity level";
    } catch (error) {
      return `Error: Failed to process request - ${
        error instanceof Error ? error.message : "Unknown error"
      }`;
    }
  }

  abstract canHandle(request: SupportRequest): boolean;
  abstract solve(request: SupportRequest): string;
}
