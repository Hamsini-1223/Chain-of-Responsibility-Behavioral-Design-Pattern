// SeniorSupport.ts
import { SupportHandler } from "./SupportHandler";
import { SupportRequest } from "./SupportRequest";

export class SeniorSupport extends SupportHandler {
  canHandle(request: SupportRequest): boolean {
    return request.complexity === 2;
  }

  solve(request: SupportRequest): string {
    return `Senior Staff: Solved "${request.issue}" for ${request.customer}`;
  }
}
