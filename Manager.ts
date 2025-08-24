// Manager.ts
import { SupportHandler } from "./SupportHandler";
import { SupportRequest } from "./SupportRequest";

export class Manager extends SupportHandler {
  canHandle(request: SupportRequest): boolean {
    return request.complexity === 3;
  }

  solve(request: SupportRequest): string {
    return `Manager: Personally handled "${request.issue}" for ${request.customer}`;
  }
}
