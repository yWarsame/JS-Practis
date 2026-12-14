// Set: stores unique values automatically, no duplicates allowed
const frontend=new Set(['JS', 'HTML', 'CSS']); 
const backend=new Set(['JS', 'Node', 'SQL']);
console.log(frontend); // Set(3) { 'JS', 'HTML', 'CSS' }
console.log(backend); // Set(3) { 'JS', 'Node', 'SQL' }

// modern Set methods (union, intersection, difference)
// const union = new Set([...frontend, ...backend]);
// console.log("Union:", union); // Set(5) { 'JS', 'HTML', 'CSS', 'Node', 'SQL' }

// const intersection = new Set([...frontend].filter(x => backend.has(x)));
// console.log("Intersection:", intersection); // Set(1) { 'JS' }

// const difference = new Set([...frontend].filter(x => !backend.has(x)));
// console.log("Difference:", difference); // Set(3) { 'HTML', 'CSS' }'
console.log("All skills:", [...frontend.union(backend)]);
console.log("Shared:", [...frontend.intersection(backend)]);
console.log("Frontend only:", [...frontend.difference(backend)]);
console.log("Backend only:", [...backend.difference(frontend)]);


//Map: key-value store where keys can be any type and insertion order is preserved
const roleCounts = new Map();
for (const role of ["admin","user","user","editor"]) {
    roleCounts.set(role, (roleCounts.get(role) ?? 0) + 1);
}
console.log("Role counts:", roleCounts);