import { add } from "./math.js";

export function greeting(): string {
  return "Hello, World!";
}

console.log(greeting());
console.log(`2 + 3 = ${add(2, 3)}`);
