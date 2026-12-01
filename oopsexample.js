class Student{
 constructor(name,age,course)
{
   this.name=name;
   this.age=age;
   this.course=course;

}
    display()
    {
       console.log("name : " + this.name);
       console.log("age : " + this.age);
       console.log("course : " + this.course);
    }
}
//creating object
let student1 = new Student ("sruthi",33);
let student2= new Student("anu",33);
let student3= new Student("anoop",32,"MBA");
student2.display();









