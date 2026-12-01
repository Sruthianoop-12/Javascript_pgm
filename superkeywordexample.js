//parent class constructor and methods we  can access superkeywords in the child class

/*class Person{
    constructor (name){
this.name=name;
    }
}
class Employee extends Person{
    constructor(name,salary){
        super(name);
        this.salary=salary;

    }
    display(){
        console.log("name",this.name);
        console.log("salary",this.salary)
    }
}
let obj = new Employee("sruthi",50000);
obj.display();*/

class Animal{
   breed(){

      console.log("breed name");
    }
}
class animalsmall extends Animal{
    bark()
    {
        super.breed();
         console.log("my dog");
    }
}

let obj = new animalsmall("dog","bark");
obj.bark();
obj.breed();