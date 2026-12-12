const point = 82;
//ternary operator for concise binary decisions
const status = point >= 50 ? "Passed" : "Fail";
console.log(`Status: ${status}`);

// Guard clauses / if-else statements 
if (point >= 90) {
  console.log("Grade: A");
} else if (point >= 80) {
  console.log("Grade: B");
} else {
  console.log("Grade: C");
}

// modern loop over values: for...of
const tools = ["VS Code", "Git", "Node.js"];
for (const tool of tools) {
  console.log(`Tool: ${tool}`);
}
// classic index-based loop: for
for (let i = 0; i <=3; i++) {
  console.log(`Tool at index ${i}: ${tools[i]}`);
}
