let userName = prompt("Enter the userName");
let userRollNo = Number(prompt("Enter the userRollNo"));
let userClass = prompt("Enter the userClass");

let user ={
    userName, 
    userRollNo,
    userClass,
    assignValue: function(userName,userRollNo,userClass){
        this.userName=userName;
        this.userRollNo=userRollNo;
        this.userClass=userClass;
    },
    greet: function(){
        console.log(this.userName,this.userRollNo,this.userClass);
    }
}
user.assignValue(userName,userRollNo,userClass);
user.greet();