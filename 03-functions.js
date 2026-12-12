// Standard function with default parameters
function greet(name = "Guest") {
    return `Hello, ${name}!`;
}
console.log(greet()); // Output: Hello, Guest!

// Arrow function (concise implicit return)
const multiply = (a, b) => a * b;
console.log(multiply(4, 5)); // Output: 20
// callback :passing a function as an argument to another function
function processNumbers(num, operation) {
    return operation(num);
}

console.log(greet("Yasin")); // Output: Hello, Yasin!
console.log(multiply(4, 6)); // Output: 24
console.log (processNumbers(10, (n) => n * n)); // Output: 100