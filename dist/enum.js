"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Priority;
(function (Priority) {
    Priority["low"] = "low";
    Priority["medium"] = "medium";
    Priority["high"] = "high";
})(Priority || (Priority = {}));
console.log(Priority.low);
console.log(Priority.medium);
console.log(Priority.high);
var UserRole;
(function (UserRole) {
    UserRole["user"] = "USER";
    UserRole["admin"] = "ADMIN";
})(UserRole || (UserRole = {}));
const user1 = {
    id: 1,
    name: "nethra",
    role: UserRole.user,
    email: "nethra@gmail.com",
    isvalid: true
};
const user2 = {
    id: 2,
    name: "areme",
    role: UserRole.admin,
    email: "areme@gmail.com",
    isvalid: true
};
//create  loginn  function 
function login(user) {
    //we should login to the user to the website 
    console.log(`${user.name} has logged in successflly`);
    ;
    //check the user role 
    if (user.role === UserRole.admin) {
        console.log(`${user.name}, Welcome Admin! You have full access to the website.`);
        return;
    }
    else {
        console.log(`${user.name}, Welcome User! You have limited access to the website.`);
    }
}
login(user1);
