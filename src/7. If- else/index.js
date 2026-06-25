// If - else

let age = 20;

console.log("Your age:", age);

if(age < 18) {
    console.log("You are not over 18. Don't have access to this content.");
}
else {
    console.log("You are over 18. Welcome to the content!");
}

let score = 100;
let group = "A";

if(score >= 90 && score <= 100) {
    group = "A";
}
else if(score >= 80 && score < 90) {
    group = "B";
}
else if(score >= 70 && score < 80) {
    group = "C";
}
else if(score >= 60 && score < 70) {
    group = "D";
}

else if(score > 100 || score < 0) {
    group = "Invalid score";
}
else {
    group = "F";
}

// if the score is invalid
if(group === "Invalid score") {
    console.log(`Your score: ${score}. The score you entered is invalid.`);
}
else {
    console.log(`Your score: ${score}. You are in Group ${group}.`);
}
