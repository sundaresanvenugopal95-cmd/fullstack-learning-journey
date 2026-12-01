// Create a file called day2.js. Before running it with node day2.js, 
// write down what you predict each snippet will output 
// (or if it will throw an error) and why.
//  Then run them one by one to check your mental model.

// Snippet 1
console.log(x);
var x = 5;
console.log(x);
// It will output "undefined" first because of hoisting, then it will output "5" after the variable is assigned.
// Snippet 2
console.log(y);
let y = 10;
// It will throw a ReferenceError because let and const are not hoisted in the same way as var, and they are in a temporal dead zone until they are declared.
// Snippet 3
hello(); 
function hello() {
  console.log("Hello from function declaration!");
}
//it will output "Hello from function declaration!" because function declarations are hoisted to the top of their scope, allowing them to be called before they are defined.
// Snippet 4
var a = 1;
function test() {
  console.log(a);
  var a = 2;
  console.log(a);
}
test();
// It will output "undefined" first because of hoisting, then it will output "2" after the variable is assigned. The local variable 'a' inside the function shadows the global variable 'a', and due to hoisting, the local 'a' is undefined at the time of the first console.log() call.
// Snippet 5
let count = 100;
function showCount() {
  console.log(count);
}
function run() {
  let count = 50;
  showCount();
}
run();
// It will output "100" because the showCount function accesses the count variable from its outer scope (the global scope) where count is 100, not the local count variable inside the run function.