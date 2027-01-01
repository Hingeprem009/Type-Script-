let values: number[] = [10, 20, 30, 40, 50];

//Find the first number greater than 20

let result: number | undefined = values.find((num: number) => {
    return num > 20;
});

console.log("Found Number:", result);
