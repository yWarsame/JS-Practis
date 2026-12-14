//Lexical Scope & Private State

// A closure remembers variables from its outer function even after the outer function finishes
function createCounter(start = 0) {
  let count = start; // Private — cannot be accessed directly from outside

  return {
    increment: () => ++count,
    decrement: () => --count,
    value: () => count,
  };
}
const counter = createCounter(10);
console.log(counter.increment()); // 11
console.log(counter.increment()); // 12
console.log(counter.value());     // 12
// The count variable is not accessible directly
console.log(counter.decrement()); // 11
console.log(counter.value());     // 11