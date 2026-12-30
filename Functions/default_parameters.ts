// Function with a default parameter.
function greet(name: string = "Student"): void {

    console.log("Hello", name);
}

// Calling with a value.
greet("Prem");

// Calling without a value.
greet();