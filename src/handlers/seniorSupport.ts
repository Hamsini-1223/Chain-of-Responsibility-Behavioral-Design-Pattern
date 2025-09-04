// File: src/handlers/seniorSupport.ts
import { SupportHandler } from "./supportHandler";
import { SupportRequest } from "../models/supportRequest";

export class SeniorSupport extends SupportHandler {
  canHandle(request: SupportRequest): boolean {
    return request.complexity === 2;
  }

  solve(request: SupportRequest): string {
    if (!request.customer || !request.issue) {
      throw new Error("Invalid request: Missing customer or issue details");
    }
    return `Senior Support: Handled "${request.issue}" for ${request.customer}`;
  }
}
