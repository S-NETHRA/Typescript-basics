//there exixts a shortcut to do the number form array by index that is first , second , thrid and so on
//we can do that by destructuring the array
const  nums:number []=[1,2,3,4];
const  [first, secnd,third]=nums;
console.log(first,secnd,third);
const [,,,fourth]=nums;
console.log(fourth);


//object destructuring

enum votestatus {
    canvote = "VOTE",
    noteligible = "NOT ELIGIBLE",
}

const user={

    name:"nethra",
    age:22,
    iseligible:votestatus.canvote

}
const {name , age, iseligible}=user;
console.log(name , age, iseligible);

