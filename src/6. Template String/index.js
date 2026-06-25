console.log("Template String Example");

const name = "Aeri";
const age = 18;

// Without Template String
const introduction = "My name is " + name + " and I am " + age + " years old.";
console.log(introduction);

// Using Template String
const introductionTemplateString = `My name is ${name} and I am ${age} years old. 
    Today I will share you about "Template String" feature in JavaScript.`; 
console.log(introductionTemplateString);