//hiding the internal details and showing the fcuntionality to the users

class atmachine{
 withdraw(amount){
    this.#verifyaccount();
 }
 #verifyaccount(){
    console.log("account verified");
 }
}
let obj = new atmachine();
obj.withdraw(console.log(5000));
