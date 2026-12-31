// The slice() method is used to extract a portion of an array without changing the original array.

let colours: string[] = ["Red", "Green", "Blue", "Yellow", "Orange"];

// Extract elements from index 1 to index 3 (3 will be excluded(array start from 0)).
let selectedColours: string[] = colours.slice(1,3);

console.log("Original Array:", colours);
console.log("Selected Colours:", selectedColours); //Green,Blue