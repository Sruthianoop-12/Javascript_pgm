/*class TestResult{

    constructor(testName,status){

this.testName=testName;
this.status=status;

    }
    showResult(){

        console.log("Test name :"+ this.testName);
        console.log("status:"+ this.status);
    }
}

let student1 = new TestResult ("Login Test","Passed");
let student2= new TestResult("Checkout Test","failed");

student1.showResult();
student2.showResult();*/

/*class TestResult {
  constructor(testName, status) {
    this.testName = testName;
    this.status = status;
  }

  showResult() {
    console.log("Test name: " + this.testName);
    console.log("Status: " + this.status);
  }
}

let student1 = new TestResult("Login Test", "Passed");
let student2 = new TestResult("Checkout Test", "failed");

student1.showResult();
student2.showResult();*/

/*class Animal{
    makeSound(){

        console.log("animal name");
    }
}
class Dog extends Animal{
    makeSound(){

        console.log("bark");
    }
}
class Cat extends Animal{
    makeSound(){

        console.log("meow");
  }
}
let obj=new Dog();
let obj2=new Cat();
obj.makeSound();
obj2.makeSound();*/


class employee{
         #salary=45000;
    constructor (name,department,){
        this.#salary;
        this.name=name;
        this.department=department;
    }
    displaySalary(){
         console.log("name is :",this.name);
         console.log("department is :",this.department);
        console.log("salary is :",this.#salary);
    }
}
let obj=new employee("sruthi","IT");
obj.displaySalary();




