# Chain of Responsibility Pattern - Support System

A TypeScript implementation of the Chain of Responsibility behavioral design pattern using a helpdesk support system.

## Overview

The Chain of Responsibility pattern allows requests to be passed through a chain of handlers. Each handler decides whether to process the request or forward it to the next handler.

**Example**: Customer support escalation where requests flow from Junior Support → Senior Support → Manager until someone can resolve the issue.

## Project Structure

```
├── SupportRequest.ts      # Request interface
├── SupportHandler.ts      # Abstract base handler
├── JuniorSupport.ts       # Level 1 support handler
├── SeniorSupport.ts       # Level 2 support handler
├── Manager.ts             # Level 3 support handler
├── SupportSystem.ts       # System coordinator
├── main.ts                # Interactive console interface
├── demo.ts                # Demo script
├── package.json           # Project configuration
└── tsconfig.json          # TypeScript configuration
```

## Class Diagram

```
                    User/Client
                         │
              ┌──────────┼──────────┐
              │                     │
              ▼                     ▼
       SupportConsole           demo.ts
              │                     │
              └──────────┬──────────┘
                         │
                         ▼
                  SupportSystem
                         │
                         ▼
                  SupportHandler
                    (abstract)
                         │
              ┌──────────┼──────────┐
              │          │          │
              ▼          ▼          ▼
       JuniorSupport SeniorSupport Manager
              │          │          │
              └──────────┼──────────┘
                         │
                         ▼
                  SupportRequest
```

## Installation and Usage

### Prerequisites

- Node.js (v14 or higher)
- TypeScript compiler

### Setup

```bash
# Install TypeScript globally
npm install -g typescript

# Compile TypeScript files
tsc *.ts

# Run interactive version
node main.js

# Run demo version
node demo.js
```

### Alternative with NPM

```bash
npm install
npm run dev    # Interactive version
npm run demo   # Demo version
```

## How It Works

### Support Levels

- **Level 1**: Junior Support handles basic issues (password reset, simple questions)
- **Level 2**: Senior Support handles medium complexity issues (software installation)
- **Level 3**: Manager handles complex issues (server crashes, system failures)

### Request Flow

```
Request → Junior Support → Senior Support → Manager → Result
```

If a handler cannot process the request, it automatically forwards to the next handler in the chain.

## Example Usage

### Interactive Mode

```
Welcome to Support Ticket System
Support Chain: Junior Support → Senior Support → Manager

What would you like to do?
1. Submit a support ticket
2. View system info
3. Run demo
4. Exit

Enter your choice (1-4): 1

Your name: John
Describe your issue: Password reset
Issue complexity (1-3): 1

Ticket from John: "Password reset" (Level 1)
Result: Junior Staff: Fixed "Password reset" for John
```

### Demo Output

```
Ticket from John: "Password reset" (Level 1)
Result: Junior Staff: Fixed "Password reset" for John

Ticket from Sarah: "Software installation" (Level 2)
Result: Senior Staff: Solved "Software installation" for Sarah

Ticket from Mike: "Server crash" (Level 3)
Result: Manager: Personally handled "Server crash" for Mike
```

## Output

### Interactive Version (`node main.js`)

```
🎯 Welcome to Support Ticket System
=====================================
Support Chain: Junior Support → Senior Support → Manager
=====================================

What would you like to do?
1. Submit a support ticket
2. View system info
3. Run demo
4. Exit

Enter your choice (1-4): 1

📋 Submit New Support Ticket
----------------------------
Your name: Alice
Describe your issue: Can't login to my account
Issue complexity (1-3): 1

⏳ Processing your ticket...

Ticket from Alice: "Can't login to my account" (Level 1)
Result: Junior Staff: Fixed "Can't login to my account" for Alice

✅ Ticket processed successfully!

Press Enter to continue...
```

### Demo Version (`node demo.js`)

```
=== Support Ticket System Demo ===
Support Chain: Junior Support → Senior Support → Manager
===================================

Ticket from John: "Password reset" (Level 1)
Result: Junior Staff: Fixed "Password reset" for John

Ticket from Sarah: "Software installation" (Level 2)
Result: Senior Staff: Solved "Software installation" for Sarah

Ticket from Mike: "Server crash" (Level 3)
Result: Manager: Personally handled "Server crash" for Mike

Ticket from Lisa: "Email not working" (Level 1)
Result: Junior Staff: Fixed "Email not working" for Lisa

Ticket from Tom: "Database corruption" (Level 3)
Result: Manager: Personally handled "Database corruption" for Tom

🎉 Demo completed!
```

### Chain Processing Examples

```
Level 1 Request → Junior Support (✅ Handled)
Level 2 Request → Junior Support (❌ Skip) → Senior Support (✅ Handled)
Level 3 Request → Junior Support (❌ Skip) → Senior Support (❌ Skip) → Manager (✅ Handled)
```

## Key Components

### SupportRequest Interface

```typescript
interface SupportRequest {
  issue: string;
  customer: string;
  complexity: number; // 1=easy, 2=medium, 3=hard
}
```

### SupportHandler Abstract Class

```typescript
abstract class SupportHandler {
  protected next?: SupportHandler;

  setNext(handler: SupportHandler): SupportHandler;
  handle(request: SupportRequest): string;
  abstract canHandle(request: SupportRequest): boolean;
  abstract solve(request: SupportRequest): string;
}
```

### Concrete Handlers

Each concrete handler implements the `canHandle()` and `solve()` methods:

- **JuniorSupport**: Handles complexity level 1
- **SeniorSupport**: Handles complexity level 2
- **Manager**: Handles complexity level 3

## Pattern Benefits

- **Loose Coupling**: Client doesn't need to know which handler processes the request
- **Single Responsibility**: Each handler has one specific responsibility
- **Open/Closed Principle**: Easy to add new handlers without modifying existing code
- **Flexibility**: Handlers can be reordered or modified at runtime

## Real-World Applications

- Customer support escalation systems
- Event handling in GUI frameworks
- Middleware in web frameworks
- Request processing pipelines
- Authorization and authentication systems

## Author

Built by Ms Hamsini S
