// main.ts - Interactive Console Interface
import * as readline from "readline";
import { SupportSystem } from "./SupportSystem";

class SupportConsole {
  private support: SupportSystem;
  private rl: readline.Interface;

  constructor() {
    this.support = new SupportSystem();
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
  }

  start(): void {
    console.log("\n🎯 Welcome to Support Ticket System");
    console.log("=====================================");
    console.log(this.support.getSystemInfo());
    console.log("=====================================\n");

    this.showMenu();
  }

  showMenu(): void {
    console.log("\nWhat would you like to do?");
    console.log("1. Submit a support ticket");
    console.log("2. View system info");
    console.log("3. Run demo");
    console.log("4. Exit");

    this.rl.question("\nEnter your choice (1-4): ", (choice) => {
      this.handleChoice(choice.trim());
    });
  }

  handleChoice(choice: string): void {
    switch (choice) {
      case "1":
        this.submitTicket();
        break;
      case "2":
        this.viewSystemInfo();
        break;
      case "3":
        this.runDemo();
        break;
      case "4":
        this.exit();
        break;
      default:
        console.log("❌ Invalid choice. Please try again.");
        this.showMenu();
    }
  }

  submitTicket(): void {
    console.log("\n📋 Submit New Support Ticket");
    console.log("----------------------------");

    this.rl.question("Your name: ", (name) => {
      this.rl.question("Describe your issue: ", (issue) => {
        console.log("\nComplexity Levels:");
        console.log("1 - Easy (password reset, basic questions)");
        console.log("2 - Medium (software problems, installation issues)");
        console.log("3 - Hard (server crashes, database issues)");

        this.rl.question("Issue complexity (1-3): ", (complexity) => {
          const level = parseInt(complexity);

          if (level >= 1 && level <= 3) {
            console.log("\n⏳ Processing your ticket...");
            this.support.submitTicket(name, issue, level);
            console.log("\n✅ Ticket processed successfully!");
          } else {
            console.log("❌ Invalid complexity level. Please use 1, 2, or 3.");
          }

          this.askToContinue();
        });
      });
    });
  }

  viewSystemInfo(): void {
    console.log("\n📊 System Information");
    console.log("--------------------");
    console.log(this.support.getSystemInfo());
    console.log("\nHow it works:");
    console.log("• Level 1 issues → Junior Support");
    console.log("• Level 2 issues → Senior Support");
    console.log("• Level 3 issues → Manager");
    console.log("• If no one can help → Error message");

    this.askToContinue();
  }

  runDemo(): void {
    console.log("\n🎬 Running Demo...");
    console.log("==================");

    // Demo tickets
    this.support.submitTicket("John", "Password reset", 1);
    this.support.submitTicket("Sarah", "Software installation", 2);
    this.support.submitTicket("Mike", "Server crash", 3);
    this.support.submitTicket("Lisa", "Email not working", 1);

    console.log("\n🎉 Demo completed!");
    this.askToContinue();
  }

  askToContinue(): void {
    this.rl.question("\nPress Enter to continue...", () => {
      this.showMenu();
    });
  }

  exit(): void {
    console.log("\n👋 Thank you for using Support Ticket System!");
    console.log("Have a great day!");
    this.rl.close();
  }
}

// Start the interactive console
const console_app = new SupportConsole();
console_app.start();
