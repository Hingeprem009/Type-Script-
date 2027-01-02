// Parent interface.
interface Person {
    name: string;
    age: number;
}

// Child interface extends Person.
interface Student extends Person {
    course: string;
    rollNumber: number;
}

// Create a student object.
let data1: Student = {
    name: "Prem",
    age: 20,
    course: "Computer Science",
    rollNumber: 101
};

// Display student information.
console.log("Name:", data1.name);
console.log("Age:", data1.age);
console.log("Course:", data1.course);
console.log("Roll Number:", data1.rollNumber);