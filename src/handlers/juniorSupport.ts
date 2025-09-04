// File: src/handlers/juniorSupport.ts
import { SupportHandler } from "./supportHandler";
import { SupportRequest } from "../models/supportRequest";

export class JuniorSupport extends SupportHandler {
  canHandle(request: SupportRequest): boolean {
    return request.complexity === 1;
  }

  solve(request: SupportRequest): string {
    if (!request.customer || !request.issue) {
      throw new Error("Invalid request: Missing customer or issue details");
    }
    return `Junior Support: Resolved "${request.issue}" for ${request.customer}`;
  }
}
