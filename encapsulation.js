//wrapping up of data and properties data in to single unit(class).to protect it from another class ,child class

//
class bankaccount{
  #balance=2000;
  deposit(amount){
    if (amount>0){
        this.#balance =+ amount;
  console.log("amount deposited",amount)
    }
  }
  getbalance(){
     console.log("current balance",this.#balance);
  }
}
let obj = new bankaccount();
obj.deposit(15);
obj.getbalance();

