'use strict'
/*const greet = function(greeting){
    return function(name){
        console.log(`${greeting} ${name}`)
    }
}
const greeter = greet('hey');//greeter is a function
greeter('chanikya');
//we can write this as same way as below
greet('hello')('chanikya')
*/
//Can you write greet function in arrow function

const greet =(greeting)=>(name)=>console.log(`${greeting} ${name}`);
greet('hello')('sai');


const AirIndia = {
    name: 'air india',
    codeName : 'AI',
    bookings : [],
    book(flightNum, Name){
        console.log(`Hey ${Name}, ticket booked for ${this.name} on seat number ${this.codeName}${flightNum}`);    
    this.bookings.push({flight:`${this.codeName}${flightNum}`,Name});
    },   
};
AirIndia.book(235,'Bankapalli Chanikya');
AirIndia.book(456,'bankapalli Chanu');
console.log(AirIndia.bookings);
//This keyword points to Airindia object itself and we are calling the airindia book method

const kingFisher = {
    name: 'king Fisher',
    codeName:'KF',
    bookings :[],
    /*book(flightNum, Name){
        console.log(`Hey ${Name}, ticket booked for ${this.name} on seat number ${this.codeName}${flightNum}`);    
    this.bookings.push({flight:`${this.codeName}${flightNum}`,Name})
    },*/
}
//kingFisher.book(345,'Bankapalli Sai');

const book = AirIndia.book;//we can store the function in  variable because JS has first class functions concept

//book(675,'RAM');//it will throw error because it is a regular function and in regular function this keyword points to undefined
// To fix this problem by using call and apply methods

//CALL method

//In call method, the object should have same keys
book.call(kingFisher,345,'Bankapalli Chanikya');
console.log(kingFisher);
book.call(AirIndia,789,'Sai Kumar');
//In apply method, we can pass the arguments in array
const argu = [890,'Chanikya Bankapalli'];
book.apply(AirIndia,argu);
//We can use same by using  call method and spread operator
//Prefferable method
book.call(AirIndia,...argu);
        // Bind method

const bookAI = book.bind(AirIndia);
const bookKF = book.bind(kingFisher)
bookAI(45,'Chanukya B');
bookKF(46,'Channn');
console.log(AirIndia);
//We can give default values as well in bind method then call that method

const bookAI23 = book.bind(AirIndia,25);
bookAI23('Chanukya bankapalli');
bookAI23('BhagyaLakshmi');
//You will get default value for the ticket values
// partial application: it means a part of arguments of the original function are already applied
//using bind method in event handler function
AirIndia.planes = 300;
AirIndia.buyP = function(){
    console.log(this);
    this.planes ++;
    console.log(this.planes);
}
//document.querySelector('.buy').addEventListener('click',AirIndia.buyP);//here this keyword will points to button element because we calling the button element
//If we need to resolve it we have to use bind method
document.querySelector('.buy').addEventListener('click', AirIndia.buyP.bind(AirIndia));
//partial application function
/*
const tax =(rate,value)=>value + value * rate;
console.log(tax(0.2,100));
//we can give the rate value ass default using bind method
const taxVAT = tax.bind(null,0.23);
//const taxVAT = (value)=>value + value * 0.23;
console.log(taxVAT(200));
console.log(taxVAT(500));
*/
const tax = function(rate){
    return function(value){
        return value + value * rate ;
    }
}
const taxVAT = tax(0.23);
console.log(taxVAT(300));



/* 
Let's build a simple poll app!

A poll has a question, an array of options from which people can choose, and an array with the number of replies for each option. This data is stored in the starter object below.

Here are your tasks:

1. Create a method called 'registerNewAnswer' on the 'poll' object. The method does 2 things:
  1.1. Display a prompt window for the user to input the number of the selected option. The prompt should look like this:
        What is your favourite programming language?
        0: JavaScript
        1: Python
        2: Rust
        3: C++
        (Write option number)
  
  1.2. Based on the input number, update the answers array. For example, if the option is 3, increase the value AT POSITION 3 of the array by 1. Make sure to check if the input is a number and if the number makes sense (e.g answer 52 wouldn't make sense, right?)
2. Call this method whenever the user clicks the "Answer poll" button.
3. Create a method 'displayResults' which displays the poll results.
 The method takes a string as an input (called 'type'), 
 which can be either 'string' or 'array'. If type is 'array',
 simply display the results array as it is, using console.log(). 
 This should be the default option. If type is 'string', 
 display a string like "Poll results are 13, 2, 4, 1". 
4. Run the 'displayResults' method at the end of each 'registerNewAnswer'
 method call.

HINT: Use many of the tools you learned about in this and the last section 😉

BONUS: Use the 'displayResults' method to display the 2 arrays in the test 
data. Use both the 'array' and the 'string' option.
 Do NOT put the arrays in the poll object! So what shoud the this keyword 
 look like in this situation?

BONUS TEST DATA 1: [5, 2, 3]
BONUS TEST DATA 2: [1, 5, 3, 9, 6, 1]

GOOD LUCK 😀
*/

const poll = {
    question : 'What is your favourite programming language?',
    options:['0:javascript','1:python','2:rust','3:C++'],
    answers:new Array(4).fill(0),
    //get answer
    registerNewAnswer(){
       const answer = Number(prompt(`${this.question}\n${this.options.join('\n')} 
       \n(write option number)`));
       //console.log(answer);
       typeof answer == 'number' && answer < this.answers.length && this.answers[answer]++;
       //console.log(this.answers);
       this.displayResults();
       this.displayResults('string');
    },
    displayResults(type ='array'){
      if(type ==='array'){
        console.log(this.answers);
      }else if(type ==='string'){
        console.log(`Poll results are ${this.answers.join(',')}`);
      }
    }
};
//poll.displayResults();
document.querySelector('.poll').addEventListener('click',poll.registerNewAnswer.bind(poll));
//bonus

poll.displayResults.call({answers:[5, 2, 3]},'string');

             //Immedietly invoked function expressions

//The function will excute once and disappeared after excuted.
//normal function
const runOnce = function(){
    console.log('It will disappear after calling');
};
runOnce();
//IIFE
(function(){
    console.log('It will disappear after calling');
})();
//IIFE in arrow function
(()=>console.log('It is also disappear after calling'))();

/*
Functions creates scopes and global scope doesn't access the variable
inside of the scope.
Reason to use IIFE is To hide variables in scopes.
variables declared with let & const create their own scope inside the block
But var variable is functioned scope
*/
           //Closures

           
const secureBooking = function(){
    let passengerCount = 0;
    return function(){
        passengerCount++;
        console.log(passengerCount);
    }
};
const booker = secureBooking();
booker();
booker();
booker();
console.dir(booker);
/*
excution context, call stack and scope chain

* Each excution context has a variable environment which contains
 it's local variables.

before understanding about closures, we have to learn about above three topics
**We don't create closures manually like arrays, objects. closures simply 
happens automatically.
** Closure makes a function to remember all the vqriables that existed at the 
function's birth place.

** If an object is reachable by a closure, it can not be garbage collected and 
it will stay in the heap indefinitly. this only applies to objects in the heap and
to variable environments for variables that are stored in the stack as long as they are reachible by closure.

A function does not lose connection to variables that existed at function birthplace


*/

                    //Closures challenge

/* 
This is more of a thinking challenge than a coding challenge 🤓

Take the IIFE below and at the end of the function, 
attach an event listener that changes the color of the selected h1 element ('header')
 to blue, each time the BODY element is clicked. Do NOT select the h1 element again!

And now explain to YOURSELF (or someone around you) WHY this worked! Take all the time you need. Think about WHEN exactly the callback function is executed, and what that means for the variables involved in this example.

GOOD LUCK 😀
*/


(function(){
    const header = document.querySelector('h1');
    header.style.color = 'red';
    document.querySelector('body').addEventListener('click',function(){
    header.style.color ='blue';
});
})();
/*document.querySelector('body').addEventListener('click',function(){
    header.style.color ='blue';
});
*/