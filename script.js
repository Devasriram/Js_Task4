
//Task 1: E-Commerce Discount System


function productDiscount(productName, price) {

if(price>1000){
  price = price-(price/100*20)

  return `final Price of ${productName}: `+ price
}
else {

    price = price-(price/100*10)

    return `final Price of ${productName}: `+ price
}

}

console.log(productDiscount("wallet",800));

console.log(productDiscount("Mobile",18000));



//Task 2: Order Processing using Callback


function placeOrder(callback){


    console.log("Order placed");

    callback(500)
    

}
function payment(amount) {

    console.log(`Payment of ${amount} successful`);
    orderSuccess()
}

function orderSuccess() {

console.log("Order delivered");
}

placeOrder(payment);


//Task 3: Employee Data Loop System
let arr=
[
 {name:"Navi", salary:50000},
 {name:"John", salary:70000},
  {name:"Dev", salary:60000},
   {name:"Ram", salary:40000}
]



for(let a in arr){

    if(arr[a].salary>=60000){
        console.log(arr[a].name+": High Salary");
        
}
else{
    console.log(arr[a].name+": Normal Salary");
}

}


//Task 4: Login Attempts (While Loop)

let correctPass="Stack123";
let attempts=0;

while(attempts<3){

    let pass=prompt("Enter your Password:")
attempts++;
console.log("Attempt " + attempts);

if(correctPass==pass){
    console.log("Login success");
        break;
}

}

//Task 5: Coupon Generator (Generator Function)

function* gen(){
   yield "10% OFF"
 yield "20% OFF"
yield "Free Delivery"
yield "Cashback"
}

let val= gen();

console.log(val.next().value);
console.log(val.next().value);
console.log(val.next().value);
console.log(val.next().value);

//Task 6: Shopping Cart Total (for...of)

let cart = [100, 200, 300, 400]
let total=0;

for(let b of cart){

    total+=b
 

}

    console.log("Final Amount:", total);

    //Task 7: User Profile System (for...in)

let user = {
  name: "Navi",
  role: "Developer",
  location: "India"
}

for(let c in user){
  console.log(c, ":", user[c]);
  
}


//Task 8: Factory Pattern (Function Reuse)

function createPhone(){
    return "Phone";
}

function createBattery(){
    return "Battery";
}

function createCharger(){
    return "Charger";
}

let order = createPhone() + " + " + createBattery() + " + " + createCharger();

console.log("Your Order:", order);

//Task 9: College Form with Default Values

let collegeForm = (name,age,department = "Not Assigned")=>{

  console.log("name :",name);
  console.log("age :",age);
  console.log("department :",department);
  

}

collegeForm("Karthick",18,"ECE")
collegeForm("Rama",19,"Cse")
collegeForm("Rama",18)

//Task 10: Currying - EMI Calculator



//Task 11: Even/Odd Analyzer


for(i=1;i<=10;i++){

    if(i%2==0){
        console.log(i+"-> Even");
        
    }
    else{
            console.log(i+"-> Odd");
    }

}

//Task 12: Function Scope Debugging

//Concepts: var, let, const

//Keyword	Scope Type
//var	Function scope
//let	Block scope
//const	Block scope

if (true) {
    var as = 10;
}

console.log(as);

// if (true) {
//     const m = 30;
// }

// console.log(m);

// if (true) {
//     const ab = 30;
// }

// console.log(ab);


//Task 13: Real-Time Alert System (IIFE)

(function(){
    console.log("🔥 Flash Sale: 50% OFF on Shirts");
})();


//Task 14: Marks Calculator with Return


function marks(x,y,z){

    var total=x+y+z;
    var avg=total/3;
    console.log("Total: "+total);
console.log("Average: "+avg);
}

marks(10,20,30);


//🔹 Task 15: Retry Offer System (Generator + Condition)


function* offerGenerator(){
    yield "10% OFF";
    yield "20% OFF";
    yield "Free Delivery";
    yield "Cashback";
}

for (let offer of offerGenerator()) {
    console.log("Offer:", offer);
}

console.log("All offers expired");
