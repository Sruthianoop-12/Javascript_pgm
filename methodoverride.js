//method overriding

class Animal{
    sound() {
console.log("animal sound");
    }
}

class Dog extends Animal{
  sound(){
    console.log("dog bark");
  }
}
let obj = new Dog();
obj.sound();