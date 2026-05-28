function sayHello(){
    console.log("Hellp");

}sayHello();


async function sayHello2(){
    console.log("Hello from async function");
}


async function sum(a,b){
    const output=await(a+b);
    return output;
}

async function multiply(a,b){
    try{
        const output=await(a*b);
        return output;
    }catch(error){
        console.log("error:",error);
    
    }
}
const output=sum(5,10);
console.log(output);
const output2=multiply(5,10);
console.log(output2);