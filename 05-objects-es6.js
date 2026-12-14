const user = {
    id: 101,
    name: "Alex",
    settings:{theme:"dark"},
}
console.log("User object:", user);
// Object Destructuring mit Alias und Standardwert
const {name:userName, role= "viewer"} = user; //— Alias
// console.log("name:", Name); // Output: Alex
//fehler Alex jetzt ist userName gespeichert

console.log("User name:", userName);
console.log("User role:", role);

//Immutability / Unveränderlichkeit
const updatedUser = { ...user, role: "admin" };
console.log("Updated user object:", updatedUser); // Output: Updated user object with role set to "admin"

//Optional Chaining (?.) und Nullish Coalescing (??)
const notifications = user.settings?.notifications ?? 0;
console.log("Notifications:", notifications); // Output: 0 (since notifications property does not exist in user.settings)

console.log(userName, role, updatedUser.role, notifications);