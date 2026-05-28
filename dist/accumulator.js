"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const nums = [1, 2, 34, 5, 6, 7, 8];
const oupt = nums.reduce((acc, elem) => {
    return acc + elem;
});
console.log(oupt);
