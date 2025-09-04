# Chain of Responsibility Pattern - Support System

A TypeScript implementation of the Chain of Responsibility behavioral design pattern using a support ticket system.

## Project Structure

```
├── src/
│   ├── models/
│   │   └── supportRequest.ts
│   ├── handlers/
│   │   ├── supportHandler.ts
│   │   ├── juniorSupport.ts
│   │   ├── seniorSupport.ts
│   │   └── manager.ts
│   ├── services/
│   │   └── supportSystem.ts
│   ├── ui/
│   │   └── supportConsole.ts
│   ├── main.ts
│   └── demo.ts
├── tsconfig.json
└── package.json
```

## Installation

```bash
npm install -g typescript
npm install
npm run build
```

## Usage

### Interactive Mode

```bash
npm start
```

### Demo Mode

```bash
npm run demo
```

## Code Explanation

### Support Request Model

```typescript
interface SupportRequest {
  issue: string;
  customer: string;
  complexity: number; // 1=basic, 2=intermediate, 3=advanced
}
```

### Abstract Handler

```typescript
abstract class SupportHandler {
  protected next?: SupportHandler;

  setNext(handler: SupportHandler): SupportHandler {
    this.next = handler;
    return handler;
  }

  handle(request: SupportRequest): string {
    if (this.canHandle(request)) {
      return this.solve(request);
    }
    if (this.next) {
      return this.next.handle(request);
    }
    return "Error: No handler available";
  }

  abstract canHandle(request: SupportRequest): boolean;
  abstract solve(request: SupportRequest): string;
}
```

### Chain Setup

```typescript
const junior = new JuniorSupport();
const senior = new SeniorSupport();
const manager = new Manager();

junior.setNext(senior).setNext(manager);
```

## Sample Output

### Interactive Mode

```
=== Support Ticket System ===
Support Chain: Junior Support → Senior Support → Manager
=============================

Menu Options:
1. Submit support ticket
2. View system information
3. Run demonstration
4. Exit

Select option (1-4): 1

--- Submit New Ticket ---
Customer name: John Smith
Issue description: Password reset
Complexity level (1-3): 1

Processing ticket...
Ticket from John Smith: "Password reset" (Level 1)
Result: Junior Support: Resolved "Password reset" for John Smith
Ticket processed successfully.
```

### Demo Mode

```
=== Support System Demo ===
Support Chain: Junior Support → Senior Support → Manager
===========================

Ticket from John Smith: "Password reset" (Level 1)
Result: Junior Support: Resolved "Password reset" for John Smith

Ticket from Sarah Johnson: "Software installation" (Level 2)
Result: Senior Support: Handled "Software installation" for Sarah Johnson

Ticket from Mike Chen: "Server crash investigation" (Level 3)
Result: Manager: Personally handled "Server crash investigation" for Mike Chen

Demo completed successfully.
```

## How It Works

The system processes support tickets through a chain of handlers:

- **Level 1**: Junior Support handles basic issues
- **Level 2**: Senior Support handles intermediate issues
- **Level 3**: Manager handles advanced issues

Each handler decides whether to process the request or forward it to the next handler in the chain.

## Key Features

- Input validation and comprehensive error handling
- Type-safe TypeScript implementation
- Clean separation of concerns with organized file structure
- Professional console interface with menu navigation
- Extensible design following SOLID principles

## Pattern Benefits

- **Decoupling**: Client doesn't need to know which handler processes the request
- **Flexibility**: Handlers can be reordered or modified at runtime
- **Single Responsibility**: Each handler has one specific responsibility
- **Open/Closed Principle**: Easy to add new handlers without modifying existing code

## Built By

Ms Hamsini S
