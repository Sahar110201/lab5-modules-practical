// app.js
import multiply, { add, subtract } from './mathModule.js';
import { toUpperCase, toLowerCase } from './stringModule.js';
import { findMax, reverseArray } from './arrayModule.js';
import { addAndLogUpper } from './mathModule.js';
 
// Call the functions and log results (your choice of arguments)
console.log('Add: ', add(5, 3));  // add function
console.log('subtract:', subtract(10,5));
console.log('Multiply: ', multiply(4, 5));  // default export
console.log('Uppercase: ', toUpperCase('hello'));  // string manipulation
console.log('Lowercase: ', toLowerCase('PEOPLE'));
console.log('Max: ', findMax([1, 2, 3, 4, 5]));  // findMax
console.log('Reversed: ', reverseArray([1, 2, 3]));  // reverseArray
addAndLogUpper(10, 20);  // new function of adding two numbers

const num = [12, 18, 9, 0, 20, 5];
const mul = 2;

const maxNum = findMax(num);
//console.log("Maximum number:", maxNum);

const multiplied = multiply(maxNum, mul);
//console.log("Multiplied value:", multiplied);

const result = toUpperCase(multiplied.toString());
console.log("result:", result);