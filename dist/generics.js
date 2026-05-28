"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function generic(value) {
    //passes the string 
    console.log(value);
}
generic("hello");
function generic2(value) {
    //returns the string
    return value;
}
const output = generic2("hello world");
console.log(output);
// function add<T>(a :T, b:T):T{
//  ;
// }
function concat(a, b) {
    var result = `${a} ${b}`;
    return result;
}
//add<number>(2,4);
console.log(concat("hey this is generics ", "it is awesome"));
function getarrele(arr) {
    return arr;
}
const output1 = getarrele([1, 2, 3, 4]);
console.log(output1);
const output2 = getarrele(['g', 'e', 'n']);
console.log(output2);
