const language = "JavaScript"; // cannot be reassigned
let score = 10;
score += 5; // score is now 15
console.log(score); // Output: 15

// Primitives : string, number, boolean, null, undefined, symbol, bigint
const isActive = true; // boolean
const emptyValue = null; // null
let notAssigned; // undefined
// BigInt
const bigNumber = 1234567890123456789012345678901234567890n; // BigInt
//Template literals(backticks) for string interpolation
console.log(`The language is ${language} and the score is ${score}.`); // Output: The language is JavaScript and the score is 15.
//Strict equality operator (===) checks value AND type; void loose equality operator (==) checks value only
console.log(5 === '5'); // Output: false
console.log(5 == '5'); // Output: true (coerces the string '5' to number 5 before comparison)