// Define a Student interface.
interface Student {
    name: string;
    age: number;
    course: string;
}

// Create an object using the interface.
let info2: Student = {
    name: "Prem",
    age: 20,
    course: "Computer Science"
};

// Display student information.
console.log("Name:", info2.name);
console.log("Age:", info2.age);
console.log("Course:", info2.course);