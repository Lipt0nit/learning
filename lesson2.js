//Task 1
let age1 = 17;
const name = "Alex";

age1 = age1 + 2;

console.log(age1);
console.log(typeof name);
console.log(age1 >= 18);

//Task 2
const username = "Mark";
const age2 = 18;
const isStudent = true;

console.log(username);
console.log(age2);

if (age2 >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}

if (isStudent) {
    console.log("Student:", isStudent);
}

//Task 3
const userAge = 20;
const hasAccount = true;
const isBanned = false;

if (userAge >= 18 && hasAccount && !isBanned) {
    console.log("Access granted");
} else {
    console.log("Access denied");
}