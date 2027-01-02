//Intersection Types combine multiple types into one type

// First type.
type Person2 = {
    name: string;
    age: number;
};

// Second type.
type s3 = {
    course: string;
    rollNumber: number;
};

// Combine both types.
type StudentDetails = Person2 & s3;

// Create an object.
let s3: StudentDetails = {
    name: "Prem",
    age: 20,
    course: "Computer Science",
    rollNumber: 101
};

console.log(s3);