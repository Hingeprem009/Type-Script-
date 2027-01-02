// Define a Student interface.
interface Student2 {
    name: string;
    age: number;
    course: string;
}

// Create an object using the interface.
let info4: Student2 = {
    name: "Prem",
    age: 20,
    course: "Computer Science"
};

// Display student information.
console.log("Name:", info4.name);
console.log("Age:", info4.age);
console.log("Course:", info4.course);