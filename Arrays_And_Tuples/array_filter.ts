let data: number[] = [10, 20, 30, 40, 50];
//Filter() numbers greeater than 20 from the given array
let filteredData: number[] = data.filter((num: number) => {
    return num > 20;
})

console.log("Original Data:", data);
console.log("Filtered Data:", filteredData);

