/*function greet(name,callback){
    console.log(name);
    callback();
}
function message(){
    console.log("Welcome to JS");
}
greet("anagha",message);*/



function orderFood(callback){

console.log("food ordered");

setTimeout(()=>
{
console.log("food is ready");
callback();
},3000);
}

function receivedFood(){
console.log("food is recived");
}
orderFood(receivedFood);


