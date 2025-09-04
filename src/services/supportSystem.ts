// File: src/services/supportSystem.ts
import { SupportHandler } from "../handlers/supportHandler";
import { SupportRequest } from "../models/supportRequest";
import { JuniorSupport } from "../handlers/juniorSupport";
import { SeniorSupport } from "../handlers/seniorSupport";
import { Manager } from "../handlers/manager";

export class SupportSystem {
  private chain: SupportHandler;

  constructor() {
    const junior = new JuniorSupport();
    const senior = new SeniorSupport();
    const manager = new Manager();

    junior.setNext(senior).setNext(manager);
    this.chain = junior;
  }

  submitTicket(customer: string, issue: string, complexity: number): string {
    try {
      if (!customer || !issue || !this.isValidComplexity(complexity)) {
        throw new Error(
          "Invalid input: Please provide customer name, issue description, and valid complexity level (1-3)"
        );
      }

      const request: SupportRequest = { customer, issue, complexity };
      console.log(`Ticket from ${customer}: "${issue}" (Level ${complexity})`);

      const result = this.chain.handle(request);
      console.log(`Result: ${result}`);
      return result;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error occurred";
      console.log(`Error: ${errorMessage}`);
      return `Error: ${errorMessage}`;
    }
  }

  private isValidComplexity(complexity: number): boolean {
    return Number.isInteger(complexity) && complexity >= 1 && complexity <= 3;
  }

  getSystemInfo(): string {
    return "Support Chain: Junior Support → Senior Support → Manager";
  }
}
