// File: src/ui/supportConsole.ts
import * as readline from 'readline';
import { SupportSystem } from '../services/supportSystem';

export class SupportConsole {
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
    console.log('\n=== Support Ticket System ===');
    console.log(this.support.getSystemInfo());
    console.log('=============================\n');
    this.showMenu();
  }

  private showMenu(): void {
    console.log('\nMenu Options:');
    console.log('1. Submit support ticket');
    console.log('2. View system information');
    console.log('3. Run demonstration');
    console.log('4. Exit');

    this.rl.question('\nSelect option (1-4): ', (choice) => {
      this.handleChoice(choice.trim());
    });
  }

  private handleChoice(choice: string): void {
    switch (choice) {
      case '1':
        this.submitTicket();
        break;
      case '2':
        this.viewSystemInfo();
        break;
      case '3':
        this.runDemo();
        break;
      case '4':
        this.exit();
        break;
      default:
        console.log('Invalid option. Please select 1-4.');
        this.showMenu();
    }
  }

  private submitTicket(): void {
    console.log('\n--- Submit New Ticket ---');

    this.rl.question('Customer name: ', (name) => {
      if (!name.trim()) {
        console.log('Error: Customer name is required.');
        this.askToContinue();
        return;
      }

      this.rl.question('Issue description: ', (issue) => {
        if (!issue.trim()) {
          console.log('Error: Issue description is required.');
          this.askToContinue();
          return;
        }

        console.log('\nComplexity Levels:');
        console.log('1 - Basic (password reset, simple questions)');
        console.log('2 - Intermediate (software issues, installations)');
        console.log('3 - Advanced (server problems, critical issues)');

        this.rl.question('Complexity level (1-3): ', (complexity) => {
          const level = parseInt(complexity);

          if (isNaN(level) || level < 1 || level > 3) {
            console.log('Error: Please enter a valid complexity level (1-3).');
            this.askToContinue();
            return;
          }

          console.log('\nProcessing ticket...');
          this.support.submitTicket(name.trim(), issue.trim(), level);
          console.log('Ticket processed successfully.');
          this.askToContinue();
        });
      });
    });
  }

  private viewSystemInfo(): void {
    console.log('\n--- System Information ---');
    console.log(this.support.getSystemInfo());
    console.log('\nEscalation Process:');
    console.log('• Level 1 → Junior Support');
    console.log('• Level 2 → Senior Support');
    console.log('• Level 3 → Manager');
    this.askToContinue();
  }

  private runDemo(): void {
    console.log('\n--- Running Demo ---');
    
    const demoTickets = [
      { name: 'John Smith', issue: 'Password reset', level: 1 },
      { name: 'Sarah Johnson', issue: 'Software installation', level: 2 },
      { name: 'Mike Chen', issue: 'Server crash investigation', level: 3 },
      { name: 'Lisa Brown', issue: 'Email configuration', level: 1 }
    ];

    demoTickets.forEach(ticket => {
      this.support.submitTicket(ticket.name, ticket.issue, ticket.level);
    });

    console.log('\nDemo completed.');
    this.askToContinue();
  }

  private askToContinue(): void {
    this.rl.question('\nPress Enter to continue...', () => {
      this.showMenu();
    });
  }

  private exit(): void {
    console.log('\nThank you for using the Support Ticket System.');
    this.rl.close();
  }
}
