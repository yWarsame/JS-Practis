const language = "JavaScript"; // Cannot be reassigned
let score = 10;                // Can be reassigned
score += 5;

// Primitives: string, number, boolean, null, undefined, symbol, bigint
const isActive = true;
const emptyValue = null;       // Intentional absence of value
let notAssigned;               // undefined

// Template literals (backticks) for string interpolation
console.log(`${language} score: ${score}`);

// Strict equality (===) checks value AND type; avoid loose equality (==)
console.log(5 === "5"); // false
console.log(5 == "5");  // true (coerces types — easy source of bugs)