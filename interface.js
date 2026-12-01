class payment{
    makepayment(){
        throw new console.error("impliment error");   
    }
}
class googlepay extends payment{
    makepayment(){
        console.log("gpay successfull");
    }
}
class phonepe extends payment{
    makepayment(){
         console.log("phonepe successfull");
    }
}

let obj= new googlepay();
let obj1= new phonepe();
obj.makepayment();
obj1.makepayment();

