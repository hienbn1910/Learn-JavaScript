console.log("Console Module Loaded");

console.log("This is a log message.");
console.info("This is an info message.");
console.warn("This is a warning message.");
console.error("This is an error message.");

// Use "," to separate or add multiple values (auto adds space), no need to use +
let name = "Alice";
let age = 20;

console.log("Name: " + name + ", Age: " + age); // Old way should be avoided
console.log("Name:", name, ", Age:", age); // Recommended way

console.log("My name is", name, "and I am", age, "years old.");

//Color the console output
console.log("%cWarning!!!", "color: yellow; font-size: 30px; font-weight: 500;");
console.log("%cError!!!", "color: red; font-size: 30px; font-weight: 600;");

