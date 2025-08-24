// SupportSystem.ts
import { SupportHandler } from "./SupportHandler";
import { SupportRequest } from "./SupportRequest";
import { JuniorSupport } from "./JuniorSupport";
import { SeniorSupport } from "./SeniorSupport";
import { Manager } from "./Manager";

export class SupportSystem {
  private chain: SupportHandler;

  constructor() {
    // Build the chain: Junior -> Senior -> Manager
    const junior = new JuniorSupport();
    const senior = new SeniorSupport();
    const manager = new Manager();

    junior.setNext(senior).setNext(manager);
    this.chain = junior;
  }

  submitTicket(customer: string, issue: string, complexity: number): string {
    const request: SupportRequest = { customer, issue, complexity };

    console.log(`\nTicket from ${customer}: "${issue}" (Level ${complexity})`);
    const result = this.chain.handle(request);
    console.log(`Result: ${result}`);
    return result;
  }

  getSystemInfo(): string {
    return "Support Chain: Junior Support → Senior Support → Manager";
  }
}
