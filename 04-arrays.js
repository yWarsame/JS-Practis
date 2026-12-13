const orders =[
    {id:1, item:"keyboard", price: 29.99, currency :"€ "},
    {id:2, item :" Monitor", price : 199.99, currency :"€ "},
    {id:3, item:"Mouse", price: 19.99, currency :"€ "},
]
console.log(orders)
// filter : keep maching items (returns a new array)
const paidOrders = orders.filter((o) => o.paid);
console.log("Empty array (no paid orders):", paidOrders); // Output: [] (empty array since no orders have 'paid' property set to true)

// map: transform every item (returns new array)
const itemNames = paidOrders.map((o) => o.item);
console.log("Empty array (no paid orders):", itemNames); // Output: [] (empty array since no orders have 'paid' property set to true)

// reduce: aggregate into a single value
const totalPaid = paidOrders.reduce((sum, o) => sum + o.price, 0);
console.log("Total paid:", totalPaid); // Output: 0 (since no orders have 'paid' property set to true)

// toSorted: sort immutably without mutating the original array
const cheapestFirst = orders.toSorted((a, b) => a.price - b.price);
console.log("Cheapest first:", cheapestFirst); // Output: Array sorted by price in ascending order

// Original array remains unchanged
console.log("Original orders array:", orders); // Output: Original orders array remains unchanged  
