// The splice() method is used to add, remove, or replace elements in an array.


let books: string[] = ["Book1", "Book2", "Book3", "Book4", "Book5"];

console.log("Original Array:", books);

// Remove one element starting from index 2.
books.splice(2, 1);
console.log("After Removing one element:", books);

// Add two new elements at index 1.
books.splice(1, 0, "NewBook1", "NewBook2");
console.log("After Adding two new elements:", books);

// Replace one element at index 3 with a new element.
books.splice(3, 1, "ReplacedBook");
console.log("After Replacing one element:", books); 