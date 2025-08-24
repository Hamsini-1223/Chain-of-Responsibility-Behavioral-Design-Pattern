// JuniorSupport.ts
import { SupportHandler } from "./SupportHandler";
import { SupportRequest } from "./SupportRequest";

export class JuniorSupport extends SupportHandler {
  canHandle(request: SupportRequest): boolean {
    return request.complexity === 1;
  }

  solve(request: SupportRequest): string {
    return `Junior Staff: Fixed "${request.issue}" for ${request.customer}`;
  }
}
