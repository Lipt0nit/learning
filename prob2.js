const users = [
    { name: "Alex", age: 17, isActive: true },
    { name: "Mark", age: 20, isActive: true },
    { name: "John", age: 25, isActive: false },
    { name: "David", age: 31, isActive: true },
    { name: "Sam", age: 16, isActive: true },
    { name: "Anna", age: 22, isActive: true }
]; 

const getUserStats = (users) => {
    const activeUsers = users.filter(user => user.isActive).length;
    const adultAndActiveUsers = users.filter(user => user.isActive && user.age >= 18);
    const adultUsers = adultAndActiveUsers.length;
    const averageAge = adultUsers
        ? adultAndActiveUsers.reduce((sum, user) => sum + user.age, 0) / adultUsers
        : 0;
    const userProfiles = adultAndActiveUsers.map(({ name, age }) => ({ name, age }));

    return { activeUsers, adultUsers, averageAge, userProfiles };
};

console.log(getUserStats(users));