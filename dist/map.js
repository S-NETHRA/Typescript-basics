"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const nums = [1, 2, 3, 4, 5];
//task is ot oduble the val
const updatedarr = nums.map((elem, idx, nums) => {
    console.log(elem, idx, nums);
    return elem * 2;
});
console.log(updatedarr);
//ccreate an array of names n print
const obj = [{
        id: 1,
        Name: "Emily",
        age: 29,
        gender: "female",
        email: "emily.johnson@x.dummyjson.com",
        phone: "+81 965-431-3024",
    },
    {
        id: 1,
        Name: "Smith",
        age: 29,
        gender: "female",
        email: "emily.johnson@x.dummyjson.com",
        phone: "+81 965-431-3024",
    },
    {
        id: 1,
        Name: "Johnson",
        age: 29,
        gender: "female",
        email: "emily.johnson@x.dummyjson.com",
        phone: "+81 965-431-3024",
    }];
const updatedusers = obj.map((elem) => {
    return elem.Name;
});
console.log(updatedusers);
// const output2=obj.map(elem)=>{
//     return  ...elem
// }
