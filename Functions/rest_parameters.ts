// ...numbers: collect multiple arguments
// number[]  : stores numbers in an array 

function addNumbers(...numbers: number[]): void {
    let sum: number = 0;
    for (let num of numbers) {
        sum += num;
    }
    console.log("Total:", sum);
}

addNumbers(10, 20, 30);
addNumbers(5, 15, 25, 35, 45);