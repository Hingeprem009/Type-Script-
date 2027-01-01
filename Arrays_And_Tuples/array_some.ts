// The some() method checks whether at least one element satisfies a condition.

let marks: number[] = [85, 92, 78, 90, 88];

// Check if any student scored above 90 
let hasHighScore: boolean = marks.some((marks: number) => {
    return marks > 90;
});

console.log("Is there any student who scored above 90?", hasHighScore); 
