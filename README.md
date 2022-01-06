# 🏢 Enterprise CRM System (2022)

> **Career Context:** Built in 2022 as a Mid-Level/Senior Engineer. This project marks the critical transition towards strictly-typed backend systems using TypeScript, and the implementation of decoupled, event-driven architectures designed to handle complex, interrelated business domains cleanly and efficiently.

## 📖 Executive Summary
The Enterprise CRM (Customer Relationship Management) System is a highly modular, enterprise-grade RESTful API built with Node.js, Express, and TypeScript. It is designed to track customer contacts, manage sales deals through complex pipelines, and trigger automated workflows. The codebase is a prime example of defensive programming, featuring strict payload validation, centralized error handling, and robust typing to prevent runtime failures.

## 🏗️ System Architecture

```mermaid
graph TD
    Client[CRM Frontend / Webhook] -->|API Requests| Router[Express Router]
    Router -->|Rate Limiter| Auth[Authentication Layer]
    Auth -->|Joi Schema Validation| Controller[Deal / Contact Controllers]
    Controller --> Service[Business Logic Services]
    Service --> DB[(Database Layer)]
    
    Service -->|Emit: DEAL_WON| EventBus[Node.js EventEmitter]
    EventBus -->|Async Trigger| SubscriberA[Email Notification Service]
    EventBus -->|Async Trigger| SubscriberB[Onboarding Task Generator]
```

## ✨ Core Features & Functionality
* **Event-Driven Domain Decoupling:** Uses the native Node.js `EventEmitter` to broadcast domain events (like `DEAL_WON` or `CONTACT_CREATED`). Independent listener services catch these events to perform background tasks like sending emails or provisioning user accounts, keeping the core sales logic entirely decoupled from side effects.
* **Strict TypeScript Typing:** Every request, response, and database model is strictly typed. This completely eliminates a massive category of `undefined` runtime errors and provides excellent developer ergonomics via IDE intellisense.
* **Joi Payload Validation:** All incoming HTTP requests are intercepted by a validation middleware powered by `Joi`. Malformed data is instantly rejected with detailed error messages before it ever reaches the controllers, protecting database integrity.
* **Centralized Exception Handling:** Custom `AppError` classes are used to distinguish between operational errors (like a user not being found) and programmer bugs. A global error handler formats these errors consistently for the frontend.

## 🧠 Design Decisions & Trade-offs
### TypeScript over Vanilla JavaScript
In a complex CRM system, the "shape" of a Deal or a Contact can change frequently as business requirements evolve. In vanilla JS, changing a property name often leads to silent failures deep within the codebase. TypeScript was chosen to enforce rigid contracts across the application, turning potential runtime crashes into compile-time errors that are caught immediately during development.

### The Event-Driven Publisher/Subscriber Pattern
**The Problem:** In a typical CRM, when a sales deal is marked as "WON", several things must happen: the finance team must be emailed, an onboarding ticket must be created, and metrics must be updated. Tangling all of this logic inside the `DealService.updateDeal()` method creates a massive, unmaintainable "God Function".
**The Solution:** The `DealService` now simply updates the database and emits a `DEAL_WON` event. Completely separate modules subscribe to this event and handle the emails and tickets asynchronously. This adheres to the Single Responsibility Principle and makes adding new post-deal workflows trivial.

### Middleware-level Validation
By validating requests at the middleware boundary rather than inside the controller logic, the controllers are guaranteed to receive perfectly formatted data. This drastically reduces the cyclomatic complexity of the controller functions, as they no longer need to contain dozens of `if (!req.body.name)` checks.

## 📂 Project Structure
```text
enterprise-crm/
├── src/
│   ├── index.ts               # Entry point and server bootstrap
│   ├── app.ts                 # Express configuration and middleware setup
│   ├── controllers/           # HTTP Request/Response handlers
│   │   └── deal.controller.ts
│   ├── services/              # Pure business logic and database interactions
│   │   └── deal.service.ts
│   ├── events/                # Event-driven architecture components
│   │   ├── eventEmitter.ts    # The central Node.js EventEmitter instance
│   │   └── deal.events.ts     # Subscribers listening for deal-related events
│   ├── validators/            # Joi schema definitions for request bodies
│   │   └── deal.validator.ts
│   ├── routes/                # Express router definitions
│   └── middlewares/           # Custom Express middlewares
│       └── errorHandler.ts    # Global exception formatting
├── tsconfig.json              # TypeScript compiler configuration
└── package.json
```

## 🚀 Setup & Installation

### Prerequisites
- **Node.js** (v18.x or higher)
- **TypeScript** (installed globally or run via npx)

### Local Development
1. **Clone the repository:**
   ```bash
   git clone https://github.com/codebyanjani-design/enterprise-crm.git
   cd enterprise-crm
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Compile TypeScript:**
   ```bash
   npm run build
   # This transpiles the TS code into the /dist directory
   ```
4. **Start the server:**
   ```bash
   npm start
   ```

## ⚙️ CI/CD Deployment Pipeline
The repository features a GitHub Actions workflow (`.github/workflows/ci.yml`). On every push to the `main` branch, the CI server automatically installs the Node packages, runs the strict TypeScript compiler (`tsc`), and executes the test suite. If the code fails to compile due to a type mismatch, the deployment is blocked, ensuring absolute stability in production.

