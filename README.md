1. What is the difference between var, let, and const?
Answer:
var, let, and const are used to declare variables in JavaScript.

var is the old way. It can be re-declared and updated. It has function scope.

let is modern. It can be updated but cannot be re-declared in the same scope. It has block scope.

const is also modern. It cannot be updated or re-declared. Its value stays fixed.

So, var is old, let is changeable, and const is fixed.





2. What is the spread operator (...)?
Answer:
The spread operator (...) is used to copy or expand elements.

It is mostly used in arrays and objects.

Example:

const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];

This will copy values of arr1 into arr2.

So, it helps to copy or combine data easily.




3. What is the difference between map(), filter(), and forEach()?
Answer:
These are array methods used to work with data.

map() creates a new array by changing each element.

filter() creates a new array by selecting some elements based on a condition.

forEach() just loops through the array but does not return a new array.

So, map changes data, filter selects data, and forEach only loops.




4. What is an arrow function?
Answer:
An arrow function is a short way to write a function using =>.

Example:

const add = (a, b) => a + b;

It is shorter and easier to write than normal functions.

So, arrow functions make code simple and clean.



5. What are template literals?
Answer:
Template literals are used to write strings easily using backticks (`).

They allow us to insert variables inside a string.

Example:

const name = "Shuvo";
console.log(`Hello ${name}`);

So, template literals make strings more flexible and readable.