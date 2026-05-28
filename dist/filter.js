"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const nums = [1, 3, 2, 45, 6, 7, 8,];
//filter to get even numbers
const even = nums.filter((elem) => {
    return elem % 2 === 0;
});
console.log(even);
const obj = [{
        name: "nethra",
        age: 19,
    },
    {
        name: "nithra",
        age: 20,
    },
    {
        name: "nilan",
        age: 24,
    },
    {
        name: "nirosh",
        age: 15,
    }
];
const updated = obj.filter((elem) => {
    return elem.age > 18;
});
console.log(updated);
