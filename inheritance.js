//inheritance : one class property and method we can use in another class
//parent class and child - parent class property and method we can use in child class- reduce code duplication
//single level ,multilevel ,and hierachy inheritance
//one parent and one child class.-single
//class a inherit class b and from class b and a inherit c etc -mulilevel.
//one parent and multiple child inherit-hierarchy.

/*class Father{
    house() {
        console.log("father");
    }
}
class Son extends  Father {
    car(){
          console.log("Car");
    }
}
let obj = new Son ();
obj.house();
obj.car();*/

//Multiple inheritance

/*class Grandfath{
house(){

console.log("my grandfather class");

}
}

class Father extends Grandfath{
    Car(){

console.log("my father class extends from grandfath");
    }
}
class Son extends Father{
    Bike(){

console.log("my son class extends from Father");
    }
}

let Son1 = new Son();
Son1.house();
Son1.Car();
Son1.Bike();*/

//Hierarchical inheritance

/*class Animal{
eat()
   {
    console.log("delicious");
   }
}

class cat extends Animal{
    food(){
        console.log("food delicious");
    }
}
class dog extends Animal{
    water() 
    {
 console.log("Drink Water");
    }
}

let forest = new dog();
forest.water();
forest.eat();
let forest1 = new cat();
forest1.food();*/


class Student{

constructor (name,age){
    this.name=name;
    this.age=age;
}
displayStudent(){
console.log("welcome student", this.name);
console.log("welcome student", + this.age);
}
}
class collegeStudent extends Student{
    course(){
        console.log("software testing");
    }
}
let obj = new collegeStudent("sruthi",33);
obj.displayStudent();
obj.course();



