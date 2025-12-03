/**
 * Simple Single File Application
 * This is the only file in the single-file-app repository
 */

class SimpleApp {
  constructor() {
    this.name = "Single File App";
    this.version = "1.0.0";
    this.createdAt = new Date().toISOString();
    this.counter = 0;
  }

  // Get app info
  getInfo() {
    return {
      name: this.name,
      version: this.version,
      createdAt: this.createdAt,
      description: "A simple single file application"
    };
  }

  // Increment counter
  increment() {
    this.counter++;
    return this.counter;
  }

  // Decrement counter
  decrement() {
    this.counter--;
    return this.counter;
  }

  // Reset counter
  reset() {
    this.counter = 0;
    return this.counter;
  }

  // Get current counter value
  getCounter() {
    return this.counter;
  }

  // Format counter with message
  formatCounter() {
    return `Counter: ${this.counter}`;
  }

  // Check if counter is positive, negative or zero
  getCounterStatus() {
    if (this.counter > 0) return "positive";
    if (this.counter < 0) return "negative";
    return "zero";
  }

  // Generate a random number
  generateRandomNumber(min = 1, max = 100) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // Simple math operations
  add(a, b) {
    return a + b;
  }

  subtract(a, b) {
    return a - b;
  }

  multiply(a, b) {
    return a * b;
  }

  divide(a, b) {
    if (b === 0) {
      throw new Error("Cannot divide by zero");
    }
    return a / b;
  }

  // String representation
  toString() {
    return `${this.name} v${this.version} - Counter: ${this.counter}`;
  }
}

// Export for Node.js environment
if (typeof module !== 'undefined' && module.exports) {
  module.exports = SimpleApp;
}

// Example usage when run directly
if (require.main === module) {
  console.log("Single File Application Demo");
  console.log("============================\n");

  const app = new SimpleApp();
  
  console.log("App Info:", app.getInfo());
  console.log("Initial counter:", app.getCounter());
  console.log("Counter status:", app.getCounterStatus());

  console.log("\n--- Testing Counter Operations ---");
  app.increment();
  console.log("After increment:", app.getCounter());
  
  app.increment();
  app.increment();
  console.log("After two more increments:", app.getCounter());
  
  app.decrement();
  console.log("After decrement:", app.getCounter());
  
  app.reset();
  console.log("After reset:", app.getCounter());

  console.log("\n--- Testing Math Operations ---");
  console.log("10 + 5 =", app.add(10, 5));
  console.log("20 - 8 =", app.subtract(20, 8));
  console.log("7 * 6 =", app.multiply(7, 6));
  console.log("50 / 5 =", app.divide(50, 5));

  console.log("\n--- Testing Random Generation ---");
  console.log("Random number (1-100):", app.generateRandomNumber());
  console.log("Random number (10-20):", app.generateRandomNumber(10, 20));

  console.log("\n--- Final State ---");
  console.log("String representation:", app.toString());
  console.log("Formatted counter:", app.formatCounter());
  console.log("\nDemo completed successfully!");
}

// Browser environment initialization
if (typeof window !== 'undefined') {
  window.SimpleApp = SimpleApp;
  
  console.log("SimpleApp loaded in browser environment");
  console.log("Usage: const app = new SimpleApp();");
}