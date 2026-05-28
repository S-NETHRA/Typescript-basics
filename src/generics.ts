function generic<T>(value :T):void{

    //passes the string 

    console.log(value);
}
generic<string>("hello");

function generic2<T>(value:T):T{
    //returns the string

    return value;
  

}
const output =generic2<string>("hello world");
console.log(output);

// function add<T>(a :T, b:T):T{
//  ;
// }
function concat<T>(a:T,b:T):T{

    var result=`${a} ${b}`;
    return result as unknown as T;
}

//add<number>(2,4);
console.log(concat<string>("hey this is generics ","it is awesome"));

function getarrele<T>(arr:T[]):T[]|undefined{

    return arr;
}

const output1= getarrele<number>([1,2,3,4]);
console.log(output1);
const output2=getarrele<string>(['g','e','n']);
console.log(output2);



