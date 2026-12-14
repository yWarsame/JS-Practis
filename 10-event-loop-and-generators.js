// ============================================================================
// PART 1: THE EVENT LOOP (Execution Order in JavaScript)
// Priority: 1. Synchronous (Call Stack) -> 2. Microtasks -> 3. Macrotasks
// ============================================================================

// Example 1: The Core rules of the Event Loop
console.log("[Ex 1] 1. Synchronous start");
// Macrotask: Placed in the Macrotask Queue. Even with a 0ms delay,
// setTimeout waits until ALL synchronous lines AND all microtasks finish.
setTimeout(() => {
  console.log("[Ex 1] 4. Macrotask (setTimeout with 0ms)");
} , 0);

// Microtask : queueMicrotask places a function directly into the Microtask Queue.
queueMicrotask(() => {
  console.log("[Ex 1] 3. Microtask (queueMicrotask)");
});
console.log("[Ex 1] 2. Synchronous end");

// Behind-the-scenes execution flow:
// 1. Call Stack immediately executes the synchronous logs ("1." and "2.").
// 2. Call Stack is now empty -> Event Loop completely drains the Microtask Queue ("3a." and "3b.").
// 3. Microtask Queue is empty -> Event Loop picks up the Macrotask ("4.").

// --- EXAMPLE 2: async/await and Nested Tasks ---
// (Short 100ms timer so Example 1 finishes printing completely first)

setTimeout(() => {
  console.log("\n--- Example 2: async/await & Nesting ---");

  async function loadData() {
    // EVERYTHING before the first 'await' still runs SYNCHRONOUSLY!
    console.log("[Ex 2] 1. Synchronous inside async function");

    // 'await' pauses this function. Everything after it is scheduled as a MICROTASK.
    await Promise.resolve();
    console.log("[Ex 2] 3. After await (Microtask)");
  }

  setTimeout(() => {
    console.log("[Ex 2] 4. Macrotask (setTimeout)");
  }, 0);

  loadData();
// Runs right after the synchronous part of loadData(), BEFORE 'await' resumes:
  console.log("[Ex 2] 2. Synchronous after calling loadData()");
}, 100);


// ============================================================================
// PART 2: GENERATORS (function* and yield)
// Regular functions run from top to bottom ('return').
// Generator functions ('function*') can PAUSE at each 'yield',
// return an intermediate value, and resume from that exact point later.
// ============================================================================

setTimeout(() => {
  console.log("\n--- Example 3: Infinite Ticket Generator ---");

  // The asterisk (*) turns the function into a generator
  function* ticketGenerator(prefix) {
    let number = 1;
    // 'while (true)' would crash a regular function (infinite loop).
    // Here it is safe because 'yield' pauses the loop on every iteration!
    while (true) {
      yield `${prefix}-${String(number).padStart(3, "0")}`;
      number++;
    }
  }

  // Calling it does NOT run the code yet — it returns a generator controller:
  const tickets = ticketGenerator("IT");

  // Calling .next() runs execution up to the next 'yield':
  console.log(tickets.next());       // { value: 'IT-001', done: false }
  console.log(tickets.next().value); // 'IT-002'
  console.log(tickets.next().value); // 'IT-003'


  console.log("\n--- Example 4: Custom Number Range (Iterator) ---");

  // Generators work automatically with 'for...of' and the spread operator (...)
  function* numberRange(start, end, step = 1) {
    for (let current = start; current <= end; current += step) {
      yield current; // Yields each value on demand without building a huge array in RAM
    }
  }

  for (const num of numberRange(10, 30, 10)) {
    console.log("Step:", num); // 10, 20, 30
  }

  // Collect all yielded values at once with [...]:
  console.log("As array:", [...numberRange(1, 5)]); // [1, 2, 3, 4, 5]


  console.log("\n--- Example 5: Sending Values Into a Generator ---");

  function* accountCalculator(startingBalance) {
    let balance = startingBalance;
    while (true) {
      // 'yield balance' outputs the current balance AND receives
      // the argument passed into the next .next(value) call in 'transaction':
      const transaction = yield balance;
      if (typeof transaction === "number") {
        balance += transaction;
      }
    }
  }

  const account = accountCalculator(100);
  console.log("Starting balance:", account.next().value); // 100 (first call runs up to the first yield)
  console.log("After +€50:", account.next(50).value);      // 150 (50 is passed into 'transaction')
  console.log("After -€30:", account.next(-30).value);     // 120 (-30 is passed into 'transaction')
}, 200);