const users = [
    { name: "Alex", age: 17, isActive: true },
    { name: "Mark", age: 20, isActive: true },
    { name: "John", age: 25, isActive: false },
    { name: "David", age: 31, isActive: true },
    { name: "Sam", age: 16, isActive: true }
];

const eligibleUsers = users
    .filter(user => user.isActive && user.age >= 18)
    .map(({ name, age }) => ({ name, age }));

console.log(eligibleUsers);