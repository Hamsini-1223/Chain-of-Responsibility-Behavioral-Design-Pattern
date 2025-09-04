// File: src/handlers/manager.ts
import { SupportHandler } from "./supportHandler";
import { SupportRequest } from "../models/supportRequest";

export class Manager extends SupportHandler {
  canHandle(request: SupportRequest): boolean {
    return request.complexity === 3;
  }

  solve(request: SupportRequest): string {
    if (!request.customer || !request.issue) {
      throw new Error("Invalid request: Missing customer or issue details");
    }
    return `Manager: Personally handled "${request.issue}" for ${request.customer}`;
  }
}
