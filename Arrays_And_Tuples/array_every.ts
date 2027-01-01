//The every() method checks whether all elements satisfy a condition.

let code: number[] = [45, 78, 90, 56, 89];
let passed: boolean = code.every((code: number) => {
    return code >= 40;
});

console.log("Did all students pass?", passed);
