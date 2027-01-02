// The sort() method is used to arrange array elements in a particular order.

let marks: number[] = [85, 92, 78, 90, 88];

console.log("Original Array:", marks);

// Sort the array in ascending order.
marks.sort((a, b) => a - b);
console.log("Sorted Array (Ascending):", marks);

// Sort the array in descending order.
marks.sort((a, b) => b - a);
console.log("Sorted Array (Descending):", marks);

// Sorting string

let Employees: string[] = ["John", "Alice", "Bob", "David"];
console.log("Original Array:", Employees);
Employees.sort();
console.log(Employees);
