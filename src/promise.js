const promise = new Promise ((resolve, reject)=>{
    reject("Promise rejected!");
})
console.log(promise);

Promise.then(()=>{
    console.log("Promise resolved!");
}).catch((error)=>{
    console.log(error);
})


//function that returns a promise 

function returnpromise(){
    return new Promise((resolve, reject)=>{
        resolve("this promise is resolved");

    })
}
const p=returnpromise();
console.log(p);