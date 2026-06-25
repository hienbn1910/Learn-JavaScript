// score: A - F

let score = 90;

switch(score) {
    case 100:
        console.log("Your score is 100. You are in Group A+.");
        break;
    case 90:
        console.log("Your score is 90. You are in Group A.");
        break;
    case 80:
        console.log("Your score is 80. You are in Group B.");
        break;
    case 70:
        console.log("Your score is 70. You are in Group C.");
        break;
    case 60:
        console.log("Your score is 60. You are in Group D.");
        break;
    case 50:
        console.log("Your score is 50. You are in Group E.");
        break;
    default:
        console.log(`Your score is not enough. You are in Group F.`);
}