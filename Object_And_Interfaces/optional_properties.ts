// Define a student object type.
let info1: {
    name: string;
    age: number;
    email?: string;
} = {
    name: "Prem",
    age: 20
};

// Display student information.
console.log("Name:", info1.name);
console.log("Age:", info1.age);
console.log("Email:", info1.email);

// Add email later.
info1.email = "prem@gmail.com";

console.log("Updated Email:", info1.email);