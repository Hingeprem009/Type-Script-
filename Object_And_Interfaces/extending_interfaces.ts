// Parent interface.
interface Person {
    name: string;
    age: number;
}

// Child interface extends Person.
interface Student extends Person {
    course: string;
    rollNumber: number;
    displayInfo(): void;
}

// Create a student object.
let valinfo: Student = {
    name: "Prem",
    age: 20,
    course: "Computer Science",
    rollNumber: 101,

    // Implement the interface method.
    displayInfo() {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
        console.log("Course:", this.course);
        console.log("Roll Number:", this.rollNumber);
    }
};

// Call the method.
valinfo.displayInfo();