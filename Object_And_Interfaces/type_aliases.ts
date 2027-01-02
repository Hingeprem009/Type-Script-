// Create a type alias for a Student.
type Student3 = {
    name: string;
    age: number;
    course: string;
};

// Create an object using the Student type.
let su: Student3 = {
    name: "Prem",
    age: 20,
    course: "Computer Science"
};

// Display student information.
console.log("Name:", su.name);
console.log("Age:", su.age);
console.log("Course:", su.course);