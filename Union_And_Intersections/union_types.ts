type s1 = {
    name: string;
    age: number | string;
};

// create an s1 object
let s1: s1 = {
    name: "Prem",
    age: 20
};
console.log("Name:", s1.name);
console.log("Age:", s1.age);

// change age from number to string
s1.age = "Twenty";
console.log("Updated Age:", s1.age);    