//Case 1
const age = 22;
let discount = 0;

if (age < 18) {
    discount = 0;
} else if (age <= 25){
    discount = 10;
} else if (age <= 60){
    discount = 5;
} else {
    discount = 15;
}

console.log("Discount:", discount + "%");

//Case 2
const points = 750;
let level = "";

if (points < 100) {
    level = "Beginner";
} else if (points < 500) {
    level = "Intermediate";
} else if (points < 1000) {
    level = "Advanced";
} else {
    level = "Expert";
}

console.log("Your level:", level);