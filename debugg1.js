const users = [
    { name: "Alex", age: 17, isActive: true },
    { name: "Mark", age: 20, isActive: true },
    { name: "John", age: 25, isActive: false },
    { name: "David", age: 31, isActive: true },
    { name: "Anna", age: 22, isActive: true }
];

function getUserStats(users) {
    const eligibleUsers = users.filter(user => user.isActive && user.age >= 18);

    const averageAge = eligibleUsers
        ? eligibleUsers.reduce((sum, user) => sum + user.age, 0) / eligibleUsers.length
        : 0;

    const names = eligibleUsers.map(({name, age}) => ({name, age}));

    return {averageAge, names};
}

console.log(getUserStats(users));