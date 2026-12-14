// Promises, async/await & Parallel Fetching
// Simulated async API call
const fetchRecord = (id) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id <= 0) reject(new Error("Invalid ID"));
      else resolve({ id, status: "active" });
    }, 300);
  });

async function loadDashboard() {
  try {
    // Run independent requests in parallel (faster than awaiting one by one)
    const [r1, r2] = await Promise.all([fetchRecord(1), fetchRecord(2)]);
    console.log("Loaded in parallel:", r1, r2);

    // Real HTTP call example (built into modern Node.js and browsers):
    // const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    // if (!res.ok) throw new Error(`HTTP ${res.status}`);
    // const todo = await res.json();
  } catch (err) {
    console.error("Failed to load:", err.message);
  } finally {
    console.log("Cleanup complete.");
  }
}

loadDashboard();