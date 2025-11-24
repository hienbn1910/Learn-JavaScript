console.log("Operators Module Loaded");

const a = 10; // number
const f = "10"; //string
const b = 5;
const c = 20;
const d = c / a + b;
const e = 12;

console.log(d); // Outputs: 7
console.log(c % e); // Outputs: 8

// ++a and a++ difference
let i = 5;

const k = ++i; //
const l = i++; //

console.log(k); // Outputs: 6
console.log(l); // Outputs: 6
console.log(i); // Outputs: 7

// Comparison Operators (ưu tiên sử dụng === so với ==)
console.log(a == f); // Outputs: true
console.log(a === f); // Outputs: false 
console.log(a != f); // Outputs: false
console.log(a !== f); // Outputs: true 
console.log(a > b); // Outputs: true
console.log(a < b); // Outputs: false
console.log(a >= b); // Outputs: true
console.log(a <= b); // Outputs: false
console.log(c > e && b < a); // Outputs: true
console.log(c > e || b > a); // Outputs: true

// Logical Operators
let isStudent = true;
let hasID = false;

console.log(isStudent && hasID); // Outputs: false (AND)
console.log(isStudent || hasID); // Outputs: true  (OR)
console.log(!hasID); // Outputs: true (NOT)