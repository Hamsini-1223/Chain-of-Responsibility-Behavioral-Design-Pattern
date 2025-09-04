// File: src/demo.ts
import { SupportSystem } from "./services/supportSystem";

const support = new SupportSystem();

console.log("=== Support System Demo ===");
console.log(support.getSystemInfo());
console.log("===========================\n");

const demoTickets = [
  { name: "John Smith", issue: "Password reset", level: 1 },
  { name: "Sarah Johnson", issue: "Software installation", level: 2 },
  { name: "Mike Chen", issue: "Server crash investigation", level: 3 },
  { name: "Lisa Brown", issue: "Email configuration", level: 1 },
  { name: "Tom Wilson", issue: "Database corruption", level: 3 },
];

demoTickets.forEach((ticket) => {
  support.submitTicket(ticket.name, ticket.issue, ticket.level);
});

console.log("\nDemo completed successfully.");
