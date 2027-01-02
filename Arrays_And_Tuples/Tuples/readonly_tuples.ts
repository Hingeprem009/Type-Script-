// Create a readonly tuple.
let data: readonly [string, number] = ["Prem", 20];

// Display tuple elements.
console.log("Student Name:", data[0]);
console.log("Student Age:", data[1]);

// This is not allowed:
// data[0] = "Rahul";
// data.push("Amit");