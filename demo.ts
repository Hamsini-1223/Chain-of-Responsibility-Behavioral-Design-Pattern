// demo.ts - Simple Demo (Non-interactive)
import { SupportSystem } from "./SupportSystem";

const support = new SupportSystem();

console.log("=== Support Ticket System Demo ===");
console.log(support.getSystemInfo());
console.log("===================================\n");

// Demo tickets showing different complexity levels
support.submitTicket("John", "Password reset", 1);
support.submitTicket("Sarah", "Software installation", 2);
support.submitTicket("Mike", "Server crash", 3);
support.submitTicket("Lisa", "Email not working", 1);
support.submitTicket("Tom", "Database corruption", 3);

console.log("\n🎉 Demo completed!");
