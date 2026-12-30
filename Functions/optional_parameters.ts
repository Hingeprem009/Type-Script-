// Function with an optional parameter.
function studentDetails(name: string, age?: number): void {

    console.log("Student Name:", name);

    if (age !== undefined) {
        console.log("Student Age:", age);
    }
}

// Calling with both parameters.
studentDetails("Prem", 21);

// Calling with only one parameter.
studentDetails("Rahul");