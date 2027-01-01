//The map() method creates a new array by applying an operation to every element of an existing array.

let numbers: number[] = [10, 20, 30, 40, 50];

// Multiply each number by 2 using map method
let doubledNumbers: number[] = numbers.map((num: number) => {
    return num * 2;
});

console.log("Original Numbers:", numbers);
console.log("Doubled Numbers:", doubledNumbers);