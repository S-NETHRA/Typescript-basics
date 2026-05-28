enum Priority{
    low="low",
    medium ="medium",
    high = "high"
}
console.log(Priority.low);
console.log(Priority.medium);
console.log(Priority.high); 

enum UserRole{
    user = "USER",
    admin = "ADMIN"
}
//CREATE A LOGIN FUNCTION N BASED ON TEH USERROLE IT WILL GRNAHT TEH ACCESS 

//user interface - user id , name , role
interface User{
     id:number,
    name: string,
    role: UserRole,
   
    email:string,
    isvalid:boolean
}

const user1:User ={

    id:1,
    name:"nethra",
    role:UserRole.user,
    email:"nethra@gmail.com",
    isvalid:true
}
const user2:User ={

    id:2,
    name:"areme",
    role:UserRole.admin,
    email:"areme@gmail.com",
    isvalid:true
}

//create  loginn  function 

function login(user:User):void{
    //we should login to the user to the website 


    console.log(`${user.name} has logged in successflly`);;

    //check the user role 
    if(user.role === UserRole.admin){
        console.log(`${user.name}, Welcome Admin! You have full access to the website.`);
        return ;
        
    }else{
        console.log(`${user.name}, Welcome User! You have limited access to the website.`);
    }
}

login(user1);