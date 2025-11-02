//  JavaScript Functions

// 1️ Function Declaration (Simple Function)

console.log();
function greet() {
  console.log("Hello Manoj!");
}
greet();

// 2️ Function with Parameters
console.log();
function add(a, b) {
  console.log("Sum =", a + b);
}
add(10, 20);

// 3️ Function with Return Value
console.log();
function multiply(x, y) {
  return x * y;
}
let result = multiply(5, 4);
console.log("Result =", result);

// 4️ Function Expression
console.log();
const subtract = function (p, q) {
  return p - q;
};
console.log("Difference =", subtract(15, 5));

// 5️ Arrow Function
console.log();
const divide = (a, b) => {
  return a / b;
};
console.log("Division =", divide(20, 5));

// One-line arrow function
const square = (n) => n * n;
console.log("Square =", square(6));

// 6️ Anonymous Function (used in setTimeout)
console.log();
setTimeout(function () {
  console.log("This message appears after 2 seconds");
}, 2000);

// 7️ Immediately Invoked Function Expression (IIFE)
console.log();
(function () {
  console.log("I run automatically!");
})();

// 8️ Nested Function (Function inside Function)
console.log();

function outer() {
  console.log("Outer function running...");

  function inner() {
    console.log("Inner function running...");
  }

  inner();
}
outer();

// 9️ Function with Default Parameters
console.log();
function welcome(name = "Guest") {
  console.log(`Welcome, ${name}!`);
}
welcome("Manoj");
welcome();

// 10 Function with Rest Parameters
console.log();
function sumAll(...numbers) {
  let total = 0;
  for (let num of numbers) {
    total += num;
  }
  console.log("Total =", total);
}
sumAll(10, 20, 30, 40);

// 11️ Callback Function
console.log();
function sayHello() {
  console.log("Hello!");
}

function greetUser(callback) {
  console.log("Welcome to the system");
  callback(); // function passed as argument
}
greetUser(sayHello);

// 12️ Constructor Function
console.log();
function Person(name, age) {
  this.name = name;
  this.age = age;
}
const user1 = new Person("Manoj", 21);
console.log("User Name:", user1.name, "| Age:", user1.age);

// 13️ Recursive Function
console.log();
function countdown(n) {
  console.log(n);
  if (n > 1) {
    countdown(n - 1);
  }
}
countdown(5);

// 14️ Function Returning Another Function
console.log();
function makeMultiplier(factor) {
  return function (num) {
    return num * factor;
  };
}
const double = makeMultiplier(2);
console.log("Double of 8 =", double(8));

// 15️ Function as an Object Property
console.log();
const calculator = {
  add: function (a, b) {
    return a + b;
  },
  sub(a, b) {
    return a - b;
  },
};
console.log("Add =", calculator.add(5, 3));
console.log("Sub =", calculator.sub(10, 4));
console.log();
