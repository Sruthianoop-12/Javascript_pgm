//properties and methods we can access from where ever - access modefiers
//inside outside and child we can access -public modifiers
//public example
/*class Student{

        constructor(name){

            this.name=name;
        }

        display(){

            console.log("student name : ", this.name);
        }
}

let obj=new Student("sruthi");
obj.display();*/

//Private example -properties and methods we can access only inside the class 


/*class Bank{
    #bankbalance=45000;
    displaybalance(){
console.log("bankbalance", this.#bankbalance);
    }
}
let obj = new Bank();
obj.displaybalance();*/
//console.log(obj.#bankbalance);-cant call balance

//private method

/*class login{

#checkpassword(){
console.log("password is private");
}
loginuser(){
  console.log("login successfull");  
  this.#checkpassword();
}
}

let obj=new login();
obj.loginuser();*/

//protected- class property and methods we can use in the same and child class

/*class employee{

    constructor (){
         this._salary=3000;
    }
}

class manager extends employee{
    disply_salary(){

        console.log("displaysalary",this._salary)
    }
}

let obj = new manager();
obj.disply_salary();*/


class vehicle{
    _engine(){

        console.log("super engine");
    }
}
class bike extends vehicle{
tyre(){
    this._engine();
    console.log("car is ready");
}
}

let obj = new bike();
obj.tyre();