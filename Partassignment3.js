
/*function calculateResult(mark){

    if(mark>50)
    {

       return "Passed"
    }
    else{

   return "Failed"
          
    }
}
console.log(calculateResult(45));
console.log(calculateResult(75));*/



/*const displayResult = (name, result) => {
  console.log(name,":", result);
};
displayResult("Sruthi", "Pass"); */

/*let learner = [{ name: "Anu", marks: 75 },{ name: "Rahul", marks: 42 },
{ name: "Meena", marks: 68 }, { name: "Arun", marks: 35 }]
console.log(learner);*/


/*let learner = [{ name: "Anu", marks: 75 },{ name: "Rahul", marks: 42 },
{ name: "Meena", marks: 68 }, { name: "Arun", marks: 35 }];
for(let names of learner)
{
    console.log(names.name);
};*/


/*function calculateResult(mark){
    if(mark>50)
    {
       return "Passed"
    }
    else{
   return "Failed"   
    }
}

const displayResult = (name, result) => {
   console.log(name,":", result);
}

let learner = [{ name: "Anu", marks: 75 },{ name: "Rahul", marks: 42 },
{ name: "Meena", marks: 68 }, { name: "Arun", marks: 35 }];
for (const data1 of learner) {
    let result=calculateResult(data1.marks);
    displayResult(data1.name,result);
}*/

/*let students = [ { name: "John", marks: 85, grade: "A" },
{ name: "David", marks: 72, grade: "B" },
{ name: "Peter", marks: 90, grade: "A+" },
{ name: "Sarah", marks: 65, grade: "C" }];
students.forEach (function (name){
console.log(name);
});*/



/*let names=[ { name: "John", marks: 85, grade: "A" },
{ name: "David", marks: 72, grade: "B" },
{ name: "Peter", marks: 90, grade: "A+" },
{ name: "Sarah", marks: 65, grade: "C" }];

let girls=names.map(function(name)
{
   return name.name;
})
console.log(girls);*/


let names=[ { name: "John", marks: 85, grade: "A" },
{ name: "David", marks: 72, grade: "B" },
{ name: "Peter", marks: 90, grade: "A+" },
{ name: "Sarah", marks: 65, grade: "C" }];
let sum = names.filter(function(marks){
return marks.marks>80;
})
console.log(sum);